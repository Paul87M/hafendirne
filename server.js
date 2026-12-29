const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

// --- Einfache "Datenbank" für Spieler & Geldbörsen ---
const DB_FILE = path.join(__dirname, 'players.json');
let users = {};
if (fs.existsSync(DB_FILE)) {
  users = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}
function saveUsers() {
  fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
}

const START_BALANCE = 25;
const ANTE = 2;

// --- Mehrere Tische ---
const tables = {};
let tableCounter = 1;

function createTable(name) {
  const id = `tisch-${tableCounter++}`;
  tables[id] = {
    id,
    name: (name || '').trim() || `Tisch ${tableCounter - 1}`,
    phase: 'lobby', // 'lobby' | 'playing' | 'result'
    pot: 0,
    players: [],
    turnIndex: 0,
    lastResult: null,
    rollSeq: 0,
  };
  return tables[id];
}

// Standard-Tisch zum Start anlegen
createTable('Zum rostigen Anker');

function broadcastLobby() {
  const list = Object.values(tables).map((t) => ({
    id: t.id,
    name: t.name,
    phase: t.phase,
    playerCount: t.players.length,
    pot: t.pot,
  }));
  io.to('lobby').emit('tablesList', list);
}

function broadcastTableState(tableId) {
  const table = tables[tableId];
  if (!table) return;
  io.to(tableId).emit('gameState', {
    tableId: table.id,
    tableName: table.name,
    phase: table.phase,
    pot: table.pot,
    turnIndex: table.turnIndex,
    lastResult: table.lastResult,
    rollSeq: table.rollSeq,
    players: table.players.map((p) => ({
      username: p.username,
      balance: users[p.username]?.balance ?? 0,
      kept: p.kept,
      currentRoll: p.currentRoll,
      rollsLeft: p.rollsLeft,
      hand: p.hand,
    })),
  });
  broadcastLobby();
}

// --- Rang-Auswertung ---
function evaluateHand(dice) {
  const s = [...dice].sort((a, b) => a - b);
  const str = s.join('');
  if (str === '123') return { id: 'hafendirne', name: 'Hafendirne', rank: -1, value: [0] };
  if (str === '456') return { id: 'admiral', name: 'Admiral', rank: 5, value: [0] };
  if (str === '345') return { id: 'kapitaen', name: 'Kapitän', rank: 4, value: [0] };
  if (s[0] === s[1] && s[1] === s[2]) {
    return { id: 'steuermann', name: `Steuermann (${s[0]}-${s[0]}-${s[0]})`, rank: 3, value: [s[0]] };
  }
  if (str === '234') return { id: 'maat', name: 'Maat', rank: 2, value: [0] };
  if (s[0] === s[1] || s[1] === s[2]) {
    const pair = s[1];
    const kicker = s[0] === s[1] ? s[2] : s[0];
    return { id: 'matrose', name: `Matrose (${pair}er, Kicker ${kicker})`, rank: 1, value: [pair, kicker] };
  }
  return { id: 'none', name: 'Fährt nicht mit', rank: 0, value: [0] };
}

function compareHands(a, b) {
  if (a.rank !== b.rank) return a.rank - b.rank;
  for (let i = 0; i < Math.max(a.value.length, b.value.length); i++) {
    if ((a.value[i] || 0) !== (b.value[i] || 0)) return (a.value[i] || 0) - (b.value[i] || 0);
  }
  return 0;
}

function rollDice(count) {
  return Array.from({ length: count }, () => Math.floor(Math.random() * 6) + 1);
}

function resolveRound(table) {
  const hasAdmiral = table.players.some((p) => p.hand && p.hand.id === 'admiral');
  const hafendirnen = table.players.filter((p) => p.hand && p.hand.id === 'hafendirne');

  let log = [];
  let winners = [];

  if (hasAdmiral && hafendirnen.length > 0) {
    winners = hafendirnen;
    const share = Math.floor(table.pot / winners.length);
    const remainder = table.pot % winners.length;
    winners.forEach((w, i) => {
      users[w.username].balance += share + (i === 0 ? remainder : 0);
    });
    log.push(`🚨 Hafendirne sticht den Admiral! ${winners.map((w) => w.username).join(', ')} erhält den gesamten Pot (${table.pot} Dublonen) ohne Heuer zu zahlen!`);
    table.pot = 0;
  } else {
    const crew = table.players.filter((p) => p.hand && p.hand.rank > 0);
    if (crew.length === 0) {
      log.push(`⚓ Niemand fährt mit! Der Pot von ${table.pot} Dublonen bleibt für die nächste Runde liegen.`);
    } else {
      crew.sort((a, b) => compareHands(b.hand, a.hand));
      const best = crew[0].hand;
      winners = crew.filter((p) => compareHands(p.hand, best) === 0);

      const otherCrew = crew.filter((p) => !winners.includes(p));
      const totalHeuer = otherCrew.length * 1;
      otherCrew.forEach((c) => {
        users[c.username].balance += 1;
      });

      const netPot = table.pot - totalHeuer;
      const share = Math.floor(netPot / winners.length);
      const remainder = netPot % winners.length;

      winners.forEach((w, i) => {
        users[w.username].balance += share + (i === 0 ? remainder : 0);
      });

      log.push(`🏆 Sieger: ${winners.map((w) => `${w.username} (${w.hand.name})`).join(' & ')}!`);
      if (otherCrew.length > 0) {
        log.push(`💰 Ausgezahlt: je 1 Dublone Heuer an ${otherCrew.map((c) => c.username).join(', ')}.`);
      }
      log.push(`🪙 Gewinnauszahlung (nach Heuer): ${netPot} Dublonen.`);
      table.pot = 0;
    }
  }

  saveUsers();
  table.phase = 'result';
  table.lastResult = {
    winners: winners.map((w) => w.username),
    messages: log,
  };
  broadcastTableState(table.id);
}

// --- Socket.io Events ---
io.on('connection', (socket) => {
  let currentUsername = null;
  let currentTableId = null;

  function leaveCurrentTable() {
    if (!currentTableId || !tables[currentTableId]) return;
    const table = tables[currentTableId];
    const oldId = currentTableId;
    socket.leave(oldId);
    if (table.phase === 'lobby' || table.phase === 'result') {
      table.players = table.players.filter((p) => p.username !== currentUsername);
    }
    currentTableId = null;
    socket.join('lobby');
    broadcastTableState(oldId);
  }

  socket.on('login', ({ username, password }) => {
    const cleanName = (username || '').trim();
    if (!cleanName || cleanName.length < 2) {
      return socket.emit('authError', 'Name muss mind. 2 Zeichen haben.');
    }
    if (!users[cleanName]) {
      users[cleanName] = { password: password || '', balance: START_BALANCE };
      saveUsers();
    } else if (users[cleanName].password !== (password || '')) {
      return socket.emit('authError', 'Falsches Passwort für diesen Namen.');
    }

    currentUsername = cleanName;
    socket.join('lobby');
    socket.emit('loginSuccess', { username: cleanName, balance: users[cleanName].balance });
    broadcastLobby();
  });

  socket.on('logout', () => {
    if (currentTableId && tables[currentTableId]) {
      const table = tables[currentTableId];
      if (table.phase === 'playing') {
        return socket.emit('toast', 'Während einer laufenden Runde kannst du dich nicht abmelden.');
      }
      leaveCurrentTable();
    }
    socket.leave('lobby');
    currentUsername = null;
    currentTableId = null;
    socket.emit('logoutSuccess');
  });

  socket.on('createTable', (tableName) => {
    if (!currentUsername) return;
    const table = createTable(tableName);
    socket.emit('tableCreated', table.id);
    broadcastLobby();
  });

  socket.on('joinTable', (tableId) => {
    if (!currentUsername) return;
    const table = tables[tableId];
    if (!table) return socket.emit('toast', 'Dieser Tisch existiert nicht mehr.');

    const existing = table.players.find((p) => p.username === currentUsername);
    if (!existing && table.phase === 'playing') {
      return socket.emit('toast', 'Runde läuft gerade – bitte kurz warten.');
    }

    if (currentTableId && currentTableId !== tableId) {
      leaveCurrentTable();
    }

    socket.leave('lobby');
    socket.join(tableId);
    currentTableId = tableId;

    if (existing) {
      existing.socketId = socket.id;
    } else {
      table.players.push({
        socketId: socket.id,
        username: currentUsername,
        kept: [],
        currentRoll: [],
        rollsLeft: 3,
        hand: null,
      });
    }

    socket.emit('joinedTable', { tableId: table.id, tableName: table.name });
    broadcastTableState(tableId);
  });

  socket.on('leaveTable', () => {
    if (!currentUsername || !currentTableId) return;
    const table = tables[currentTableId];
    if (table && table.phase === 'playing') {
      return socket.emit('toast', 'Während einer laufenden Runde kannst du den Tisch nicht verlassen.');
    }
    leaveCurrentTable();
    socket.emit('leftTable', { balance: users[currentUsername]?.balance ?? 0 });
    broadcastLobby();
  });

  socket.on('startRound', () => {
    if (!currentTableId) return;
    const table = tables[currentTableId];
    if (!table) return;
    if (table.players.length < 2) {
      return socket.emit('toast', 'Es werden mind. 2 Spieler am Tisch benötigt!');
    }
    for (const p of table.players) {
      if (users[p.username].balance < ANTE) {
        return socket.emit('toast', `${p.username} hat nicht genug Dublonen für den Einsatz (${ANTE})!`);
      }
    }
    for (const p of table.players) {
      users[p.username].balance -= ANTE;
      p.kept = [];
      p.currentRoll = [];
      p.rollsLeft = 3;
      p.hand = null;
    }
    table.pot += table.players.length * ANTE;
    table.phase = 'playing';
    table.turnIndex = 0;
    table.lastResult = null;
    saveUsers();
    broadcastTableState(table.id);
  });

  socket.on('roll', () => {
    if (!currentTableId) return;
    const table = tables[currentTableId];
    if (!table || table.phase !== 'playing') return;
    const p = table.players[table.turnIndex];
    if (!p || p.username !== currentUsername) return;
    if (p.currentRoll.length > 0) return socket.emit('toast', 'Lege erst mind. 1 Würfel beiseite!');
    if (p.rollsLeft <= 0) return;

    const needed = 3 - p.kept.length;
    p.currentRoll = rollDice(needed);
    p.rollsLeft -= 1;
    table.rollSeq += 1;

    if (p.rollsLeft === 0) {
      broadcastTableState(table.id);
      const snapshotTurn = table.turnIndex;
      setTimeout(() => {
        if (!tables[table.id] || table.phase !== 'playing' || table.turnIndex !== snapshotTurn) return;
        p.kept.push(...p.currentRoll);
        p.currentRoll = [];
        p.hand = evaluateHand(p.kept);
        table.turnIndex += 1;
        if (table.turnIndex >= table.players.length) {
          resolveRound(table);
        } else {
          broadcastTableState(table.id);
        }
      }, 1100);
      return;
    }
    broadcastTableState(table.id);
  });

  socket.on('keepDice', (indices) => {
    if (!currentTableId) return;
    const table = tables[currentTableId];
    if (!table || table.phase !== 'playing') return;
    const p = table.players[table.turnIndex];
    if (!p || p.username !== currentUsername) return;
    if (!Array.isArray(indices) || indices.length < 1) {
      return socket.emit('toast', 'Du musst mind. 1 Würfel auswählen!');
    }

    const validIndices = [...new Set(indices)].filter((i) => i >= 0 && i < p.currentRoll.length);
    if (validIndices.length === 0) return;

    const selected = validIndices.map((i) => p.currentRoll[i]);
    p.kept.push(...selected);
    p.currentRoll = [];

    if (p.kept.length === 3) {
      p.hand = evaluateHand(p.kept);
      table.turnIndex += 1;
      if (table.turnIndex >= table.players.length) {
        resolveRound(table);
        return;
      }
    }
    broadcastTableState(table.id);
  });

  socket.on('disconnect', () => {
    if (currentTableId && tables[currentTableId]) {
      const table = tables[currentTableId];
      if (table.phase === 'lobby' || table.phase === 'result') {
        table.players = table.players.filter((p) => p.username !== currentUsername);
        broadcastTableState(currentTableId);
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Hafendirne läuft auf http://localhost:${PORT}`));
