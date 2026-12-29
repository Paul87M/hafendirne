 Gemini
Neuer Chat
Mediathek
Bilder
Geplant
Anpassen
Mehr
Neues Notebook
Mini-Multiplayer-Entwicklung starten
Mikrowellen-Kaufberatung für Familien
Kartenatelier Export-Fix
Fehlende Adresse Wetten
White-Stripes-Songtitel und Bedeutung
Tankstellensuche Route
Osteoporose-Leitlinie 2008 Analyse
ICS-Therapie Schema
Springer-Link nicht abrufbar
COPD CME-Analyse
Kurze Fragen
Aktivitäten
Horn-Lehe, Bremen, Deutschland Basierend auf deinen Orten (Zuhause)
Unterhaltung mit Gemini

Ich möchte eine kleine Web App entwickeln für ein kleine Mini Multiplayer Spiel. Ich erzähle dir zunächst wie das Spiel geht. Dann entwickeln wir gemeinsam die Web App.

Super Idee! Ich bin bereit.

Erzähl mir einfach, wie das Spiel funktioniert – welche Regeln es gibt, wie viele Spieler mitmachen können und was das Ziel ist. Danach schauen wir gemeinsam, wie wir die Web-App am besten aufbauen und umsetzen. Leg los!

Das Spiel heist hafendirne und wird analog mit 3 Würfeln gespielt. Ziel ist es Teil einer Schiffsbesatzung zu werden und einen möglichst hohen Rang zu bekleiden. Einsatz sind 2 einer fiktiven Währung. Der Sieger bekommt den gesamten Einsatz, muss aber allen Besatzungsmitgliedern 1 zurück zahlen als heuer.

Der niedrigste Rang ist der Matrose (2 gleiche gewürfelt), der nächste ist der Maat (234 gewürfelt) der Steuermann (3 gleiche), der Kapitän (345) und der Admiral (456). Es wird gewürfelt 3x jedes Mal muss mindestens ein Würfel beiseite gelegt (genutzt) werden. Wenn man dann am Ende keine der genannten Kombinationen hat, fährt man nicht mit. Der Admiral hat eine Schwäche . Denn wenn er mitfährt und somit den Pot erhält, dann versuchen alle die dann noch würfeln dürfen die Hafendirne (123) zu würfeln denn diese erhält dann den ganzen pot und muss ihn mit niemandem teilen.


Wir brauchen also eine Möglichkeit dieses Spiel zu simulieren, brauchen „Geldbörsen“ mit einer beliebigen fiktiven Währung (festes Startkapital oder so) pro Spieler und die Möglichkeit sich anzumelden als Spieler. Das Spiel soll online stattfinden und die Spieler sollen sich anmelden können.

Das klingt nach einem richtig coolen, schnellen Kneipen- und Würfelspiel mit super viel Potenzial für Schadenfreude (vor allem durch die Hafendirne-Mechanik)!

Damit wir das sauber umsetzen können, habe ich mir die Regeln und offenen Randfälle schon mal durchdacht. Lass uns kurz die Logik klären, bevor wir in den Code einsteigen:
1. Die Spielregeln & offene Fragen (Logik-Check)

Deine Basisregeln sind super klar:

    Einsatz: 2 Münzen pro Spieler in den Pot.

    Würfel-Ablauf: 3 Würfel, max. 3 Würfe. Nach jedem Wurf muss mind. 1 Würfel beiseitegelegt werden.

    Ränge (aufsteigend):

        Kein Rang (fährt nicht mit)

        Matrose: 2 gleiche (z. B. 1-1-5)

        Maat: 2-3-4

        Steuermann: 3 gleiche (z. B. 2-2-2)

        Kapitän: 3-4-5

        Admiral: 4-5-6

        Sonderfall: Hafendirne: 1-2-3 (schlägt nur den Admiral, gewinnt den ganzen Pot ohne Heuer-Auszahlung).

Hier gibt es ein paar klassische Würfelspiel-Fragen, die wir für die App festlegen sollten:

    Gleichstand (Tie-Breaker): Was passiert, wenn zwei Spieler denselben Rang haben (z. B. zwei Matrosen mit 2-2-5 vs. 4-4-1, oder zwei Steuermänner mit 3-3-3 vs. 6-6-6)? Zählt die höhere Augenzahl (und beim Matrosen danach der 3. Würfel als Kicker), oder teilen sie sich den Pot?

    Auszahlung bei der Heuer: Bekommen alle Spieler, die irgendeinen Rang haben (also „mitfahren“), 1 Münze vom Sieger zurück, oder auch die, die gar nichts gewürfelt haben? (Aus deiner Beschreibung lese ich: nur Besatzungsmitglieder, die mitfahren.)

    Niemand fährt mit / Kein Admiral bei 1-2-3: Was passiert, wenn jemand eine 1-2-3 würfelt, aber kein Admiral im Spiel ist? Zählt sie dann als „fährt nicht mit“? Und was, wenn gar niemand mitfährt (Pot bleibt für die nächste Runde liegen)?

    Darf man früher aufhören? Wenn man im 1. Wurf schon eine 4-5-6 würfelt, kann man den Zug sofort beenden (alle 3 Würfel beiseitelegen).

2. Technik-Vorschlag (Einfach & Schnell)

Da es ein Online-Multiplayer-Spiel mit Login/Anmeldung und persistenten Geldbörsen sein soll, ist der modernste und schnellste Weg:

    Frontend: HTML, CSS, JavaScript (oder React/Next.js) – schön im maritimen Stil (Holztisch, Würfel-Animation).

    Backend & Datenbank: Firebase (oder Supabase). Beides hat eine kostenlose Stufe, bringt fertige Anmeldung (E-Mail/Passwort oder einfach Gast-Login mit Name), eine Echtzeit-Datenbank (damit alle Spieler sofort sehen, wer gerade würfelt) und speichert die Geldbörsen dauerhaft.

Wie möchtest du starten?
Wollen wir zuerst ein einfaches Node.js + Socket.io Setup (für echtes Live-Multiplayer im Browser mit einfachem Name-Login) oder direkt HTML/JS + Firebase/Supabase (für richtige Accounts und dauerhafte Kontostände)?

Und sag mir kurz, wie wir die 4 Regel-Fragen oben handhaben sollen, dann baue ich dir direkt die erste lauffähige Version!

Zu deinen Fragen: 1 sowie du es sagst. Sonst Split pot bei 2 Admiral z.b.

2. nur mitfahrende

3.123 nur bei Admiral von Wert, sonst nichts

4. ja mindestens 1 Würfel benutzen aber auch alle drei möglich

Perfekt, damit sind alle Regeln absolut hieb- und stichfest!

Hier noch einmal kurz zusammengefasst, wie die Logik in der App sitzen wird:

    Einsatz & Pot: Jeder zahlt 2 Dublonen (oder wie auch immer wir die Währung nennen) in den Pot.

    Zugablauf: Max. 3 Würfe. Nach jedem Wurf müssen 1 bis 3 Würfel gesichert werden. Sind alle 3 gesichert (oder der 3. Wurf vorbei), ist der Zug beendet.

    Ränge & Tie-Breaker:

        Admiral (4-5-6) > Kapitän (3-4-5) > Steuermann (Drilling; höherer Drilling gewinnt) > Maat (2-3-4) > Matrose (Paar; höheres Paar gewinnt, bei Gleichstand der 3. Würfel als Kicker).

        Hafendirne (1-2-3): Nur gültig, wenn mindestens ein Admiral in der Runde ist. Dann stiehlt sie dem Admiral den kompletten Pot ohne Heuer-Auszahlung! (Ohne Admiral = „fährt nicht mit“).

    Auszahlung: Bei einem normalen Sieg zahlt der Sieger jedem anderen mitfahrenden Besatzungsmitglied 1 Münze Heuer. Bei echtem Gleichstand (z. B. 2 Admiräle) wird der Pot (nach Abzug der Heuer für die restlichen Mitfahrer) geteilt. Fährt niemand mit, bleibt der Pot liegen.

Der Bauplan für unsere Web-App

Da du echte Online-Multiplayer-Runden mit Anmeldung und dauerhaften Geldbörsen möchtest, starten wir am besten mit einer Node.js + Socket.io App (Express-Server). Das ist extrem leichtgewichtig, läuft sofort lokal oder kostenlos auf Diensten wie Render/Railway, und alle Spieler können sich in Echtzeit an einem Tisch versammeln.

Für die Konten und Geldbörsen nutzen wir für den Anfang eine einfache JSON-Datei (oder SQLite) auf dem Server – so brauchst du keinen externen Dienst (wie Firebase) einzurichten, kannst aber später jederzeit darauf umsteigen.

Ich habe das Projekt so strukturiert, dass wir es in 2 einfachen Dateien aufbauen können:

    server.js – Der Spielserver (Login/Registrierung, Geldbörsen, Runden-Logik, Echtzeit-Sync via Socket.io).

    public/index.html – Das komplette Frontend (Login-Maske, Würfeltisch im maritimen Look, animierte Würfel, Auswertung).

Schritt 1: Das Projekt einrichten

Erstelle einen neuen Ordner (z. B. hafendirne), öffne dort dein Terminal und führe aus:
Bash

npm init -y
npm install express socket.io

Schritt 2: Der Server (server.js)

Erstelle die Datei server.js und füge diesen Code ein. Er kümmert sich um die Spieler-Accounts (Startkapital: 50 Dublonen), die sichere serverseitige Würfel-Logik (damit niemand schummeln kann) und die komplette Gewinnausschüttung.
JavaScript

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

const START_BALANCE = 50;
const ANTE = 2;

// --- Spielstatus (1 globaler Tisch für den Start) ---
let game = {
  phase: 'lobby', // 'lobby' | 'playing' | 'result'
  pot: 0,
  players: [], // { socketId, username, kept: [], currentRoll: [], rollsLeft: 3, hand: null }
  turnIndex: 0,
  lastResult: null,
};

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

function broadcastState() {
  io.emit('gameState', {
    phase: game.phase,
    pot: game.pot,
    turnIndex: game.turnIndex,
    lastResult: game.lastResult,
    players: game.players.map((p) => ({
      username: p.username,
      balance: users[p.username]?.balance ?? 0,
      kept: p.kept,
      currentRoll: p.currentRoll,
      rollsLeft: p.rollsLeft,
      hand: p.hand,
    })),
  });
}

function resolveRound() {
  const hasAdmiral = game.players.some((p) => p.hand && p.hand.id === 'admiral');
  const hafendirnen = game.players.filter((p) => p.hand && p.hand.id === 'hafendirne');

  let log = [];
  let winners = [];

  // Sonderfall: Admiral + Hafendirne
  if (hasAdmiral && hafendirnen.length > 0) {
    winners = hafendirnen;
    const share = Math.floor(game.pot / winners.length);
    const remainder = game.pot % winners.length;
    winners.forEach((w, i) => {
      users[w.username].balance += share + (i === 0 ? remainder : 0);
    });
    log.push(`🚨 Hafendirne sticht den Admiral! ${winners.map((w) => w.username).join(', ')} erhält den gesamten Pot (${game.pot} Dublonen) ohne Heuer zu zahlen!`);
    game.pot = 0;
  } else {
    // Reguläre Auswertung (1-2-3 zählt ohne Admiral als "Fährt nicht mit")
    const crew = game.players.filter((p) => p.hand && p.hand.rank > 0);
    if (crew.length === 0) {
      log.push(`⚓ Niemand fährt mit! Der Pot von ${game.pot} Dublonen bleibt für die nächste Runde liegen.`);
    } else {
      crew.sort((a, b) => compareHands(b.hand, a.hand));
      const best = crew[0].hand;
      winners = crew.filter((p) => compareHands(p.hand, best) === 0);

      // Heuer an alle anderen mitfahrenden Besatzungsmitglieder
      const otherCrew = crew.filter((p) => !winners.includes(p));
      const totalHeuer = otherCrew.length * 1;
      otherCrew.forEach((c) => {
        users[c.username].balance += 1;
      });

      const netPot = game.pot - totalHeuer;
      const share = Math.floor(netPot / winners.length);
      const remainder = netPot % winners.length;

      winners.forEach((w, i) => {
        users[w.username].balance += share + (i === 0 ? remainder : 0);
      });

      log.push(
        `🏆 Sieger: ${winners.map((w) => `${w.username} (${w.hand.name})`).join(' & ')}!`
      );
      if (otherCrew.length > 0) {
        log.push(`💰 Ausgezahlt: je 1 Dublone Heuer an ${otherCrew.map((c) => c.username).join(', ')}.`);
      }
      log.push(`🪙 Gewinnauszahlung (nach Heuer): ${netPot} Dublonen.`);
      game.pot = 0;
    }
  }

  saveUsers();
  game.phase = 'result';
  game.lastResult = {
    winners: winners.map((w) => w.username),
    messages: log,
  };
  broadcastState();
}

// --- Socket.io Events ---
io.on('connection', (socket) => {
  let currentUsername = null;

  socket.on('login', ({ username, password }) => {
    const cleanName = (username || '').trim();
    if (!cleanName || cleanName.length < 2) {
      return socket.emit('authError', 'Name muss mind. 2 Zeichen haben.');
    }
    if (!users[cleanName]) {
      // Automatische Registrierung
      users[cleanName] = { password: password || '', balance: START_BALANCE };
      saveUsers();
    } else if (users[cleanName].password !== (password || '')) {
      return socket.emit('authError', 'Falsches Passwort für diesen Namen.');
    }

    currentUsername = cleanName;
    // Prüfen ob Spieler schon in der Liste ist
    const existing = game.players.find((p) => p.username === cleanName);
    if (existing) {
      existing.socketId = socket.id;
    } else {
      game.players.push({
        socketId: socket.id,
        username: cleanName,
        kept: [],
        currentRoll: [],
        rollsLeft: 3,
        hand: null,
      });
    }

    socket.emit('loginSuccess', { username: cleanName, balance: users[cleanName].balance });
    broadcastState();
  });

  socket.on('startRound', () => {
    if (game.players.length < 2) {
      return socket.emit('toast', 'Es werden mind. 2 Spieler benötigt!');
    }
    // Einsatz einsammeln
    for (const p of game.players) {
      if (users[p.username].balance < ANTE) {
        return socket.emit('toast', `${p.username} hat nicht genug Dublonen für den Einsatz (${ANTE})!`);
      }
    }
    for (const p of game.players) {
      users[p.username].balance -= ANTE;
      p.kept = [];
      p.currentRoll = [];
      p.rollsLeft = 3;
      p.hand = null;
    }
    game.pot += game.players.length * ANTE;
    game.phase = 'playing';
    game.turnIndex = 0;
    game.lastResult = null;
    saveUsers();

    // Erster Wurf des ersten Spielers erfolgt automatisch oder per Button
    broadcastState();
  });

  socket.on('roll', () => {
    if (game.phase !== 'playing') return;
    const p = game.players[game.turnIndex];
    if (!p || p.username !== currentUsername) return;
    if (p.currentRoll.length > 0) return socket.emit('toast', 'Lege erst mind. 1 Würfel beiseite!');
    if (p.rollsLeft <= 0) return;

    const needed = 3 - p.kept.length;
    p.currentRoll = rollDice(needed);
    p.rollsLeft -= 1;

    // Beim allerletzten Wurf werden alle verbleibenden Würfel automatisch genutzt
    if (p.rollsLeft === 0) {
      p.kept.push(...p.currentRoll);
      p.currentRoll = [];
      p.hand = evaluateHand(p.kept);
      game.turnIndex += 1;
      if (game.turnIndex >= game.players.length) {
        resolveRound();
        return;
      }
    }
    broadcastState();
  });

  socket.on('keepDice', (indices) => {
    if (game.phase !== 'playing') return;
    const p = game.players[game.turnIndex];
    if (!p || p.username !== currentUsername) return;
    if (!Array.isArray(indices) || indices.length < 1) {
      return socket.emit('toast', 'Du musst mind. 1 Würfel auswählen!');
    }

    const validIndices = [...new Set(indices)].filter((i) => i >= 0 && i < p.currentRoll.length);
    if (validIndices.length === 0) return;

    const selected = validIndices.map((i) => p.currentRoll[i]);
    p.kept.push(...selected);
    p.currentRoll = [];

    // Wenn alle 3 Würfel gesichert sind -> Zug beenden
    if (p.kept.length === 3) {
      p.hand = evaluateHand(p.kept);
      game.turnIndex += 1;
      if (game.turnIndex >= game.players.length) {
        resolveRound();
        return;
      }
    }
    broadcastState();
  });

  socket.on('disconnect', () => {
    if (game.phase === 'lobby' && currentUsername) {
      game.players = game.players.filter((p) => p.username !== currentUsername);
      broadcastState();
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Hafendirne läuft auf http://localhost:${PORT}`));

Schritt 3: Das Frontend (public/index.html)

Erstelle einen Unterordner public und darin die Datei index.html. Sie enthält eine Login-/Registrierungsmaske, die Übersicht über alle Mitspieler samt Geldbörsen, den interaktiven Würfeltisch und die Runden-Auswertung.
HTML

<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hafendirne – Das Würfelspiel</title>
  <style>
    :root {
      --bg: #131c24;
      --panel: #1d2a35;
      --accent: #e6a93c;
      --accent-hover: #f2bc57;
      --text: #f0f4f8;
      --muted: #94a3b8;
      --danger: #e05a47;
      --success: #45b37c;
    }
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); display: flex; justify-content: center; padding: 20px; }
    .container { width: 100%; max-width: 780px; }
    .card { background: var(--panel); border-radius: 14px; padding: 20px; margin-bottom: 16px; box-shadow: 0 8px 24px rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.06); }
    h1, h2 { margin-top: 0; color: var(--accent); }
    .row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
    input { padding: 10px 14px; border-radius: 8px; border: 1px solid #334155; background: #0f172a; color: white; font-size: 1rem; flex: 1; }
    button { padding: 10px 18px; border-radius: 8px; border: none; background: var(--accent); color: #111; font-weight: 700; font-size: 1rem; cursor: pointer; transition: 0.15s; }
    button:hover:not(:disabled) { background: var(--accent-hover); transform: translateY(-1px); }
    button:disabled { opacity: 0.45; cursor: not-allowed; }
    button.secondary { background: #334155; color: var(--text); }
    .dice-area { display: flex; gap: 12px; margin: 14px 0; flex-wrap: wrap; }
    .die { width: 64px; height: 64px; border-radius: 12px; background: #fff; color: #111; font-size: 2rem; font-weight: 800; display: flex; align-items: center; justify-content: center; cursor: pointer; user-select: none; border: 4px solid transparent; box-shadow: 0 4px 10px rgba(0,0,0,0.4); transition: 0.15s; }
    .die.selected { border-color: var(--accent); background: #fef3c7; transform: translateY(-4px); }
    .die.kept { background: #cbd5e1; opacity: 0.9; cursor: default; border-color: var(--success); }
    .player-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; border-radius: 8px; background: rgba(0,0,0,0.2); margin-bottom: 8px; }
    .player-row.active { border: 2px solid var(--accent); background: rgba(230, 169, 60, 0.1); }
    .badge { background: rgba(255,255,255,0.1); padding: 4px 10px; border-radius: 99px; font-size: 0.85rem; }
    .pot-banner { font-size: 1.5rem; font-weight: 800; color: var(--accent); text-align: center; padding: 12px; background: rgba(230,169,60,0.12); border-radius: 10px; margin-bottom: 14px; }
    .toast { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: var(--danger); color: white; padding: 10px 20px; border-radius: 8px; font-weight: 600; display: none; }
    .hidden { display: none; }
  </style>
</head>
<body>
  <div class="container">
    <h1>⚓ Hafendirne</h1>

    <!-- LOGIN -->
    <div id="loginCard" class="card">
      <h2>Anmelden / Registrieren</h2>
      <p style="color:var(--muted); margin-top:0;">Neuer Name? Du bekommst automatisch ein Konto mit <strong>50 Dublonen</strong> Startkapital.</p>
      <div class="row">
        <input id="username" placeholder="Dein Piratenname" />
        <input id="password" type="password" placeholder="Passwort" />
        <button onclick="login()">An Bord gehen</button>
      </div>
      <p id="authError" style="color:var(--danger);"></p>
    </div>

    <!-- SPIELBEREICH -->
    <div id="gameArea" class="hidden">
      <div class="card">
        <div class="pot-banner">💰 Aktueller Pot: <span id="potAmount">0</span> Dublonen</div>
        <div id="playersList"></div>
        <div class="row" style="margin-top:12px;">
          <button id="startBtn" onclick="startRound()">Neue Runde starten (Einsatz: 2)</button>
        </div>
      </div>

      <!-- AKTIVER ZUG -->
      <div id="actionCard" class="card hidden">
        <h2 id="turnTitle">Du bist dran!</h2>
        <p id="turnInfo" style="color:var(--muted); margin-top:0;"></p>
        <div>
          <small style="color:var(--muted);">Bereits beiseitegelegt:</small>
          <div id="keptDice" class="dice-area"></div>
        </div>
        <div>
          <small style="color:var(--muted);">Aktueller Wurf (klicke mind. 1 Würfel an):</small>
          <div id="currentDice" class="dice-area"></div>
        </div>
        <div class="row">
          <button id="rollBtn" onclick="roll()">🎲 Würfeln</button>
          <button id="keepBtn" class="secondary" onclick="keepSelected()">✔ Auswahl sichern</button>
        </div>
      </div>

      <!-- ERGEBNIS -->
      <div id="resultCard" class="card hidden">
        <h2>Runden-Auswertung</h2>
        <div id="resultMessages"></div>
      </div>
    </div>
  </div>

  <div id="toast" class="toast"></div>

  <script src="/socket.io/socket.io.js"></script>
  <script>
    const socket = io();
    let me = null;
    let selectedIndices = new Set();

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.style.display = 'block';
      setTimeout(() => el.style.display = 'none', 3000);
    }

    function login() {
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      socket.emit('login', { username, password });
    }

    function startRound() { socket.emit('startRound'); }
    function roll() { socket.emit('roll'); }
    function keepSelected() {
      if (selectedIndices.size === 0) return showToast('Wähle mind. 1 Würfel aus!');
      socket.emit('keepDice', Array.from(selectedIndices));
      selectedIndices.clear();
    }

    socket.on('authError', (msg) => document.getElementById('authError').textContent = msg);
    socket.on('toast', showToast);

    socket.on('loginSuccess', ({ username }) => {
      me = username;
      document.getElementById('loginCard').classList.add('hidden');
      document.getElementById('gameArea').classList.remove('hidden');
    });

    socket.on('gameState', (state) => {
      document.getElementById('potAmount').textContent = state.pot;

      const list = document.getElementById('playersList');
      list.innerHTML = '';
      state.players.forEach((p, idx) => {
        const isActive = state.phase === 'playing' && idx === state.turnIndex;
        const row = document.createElement('div');
        row.className = 'player-row' + (isActive ? ' active' : '');
        const handText = p.hand ? ` | <strong>${p.hand.name}</strong>` : (p.kept.length ? ` | Gelegt: [${p.kept.join(', ')}]` : '');
        row.innerHTML = `
          <div>
            <strong>${p.username}</strong> ${p.username === me ? '<span class="badge">Du</span>' : ''}
            <span style="color:var(--muted); font-size:0.9rem;">${handText}</span>
          </div>
          <div class="badge">🪙 ${p.balance}</div>
        `;
        list.appendChild(row);
      });

      document.getElementById('startBtn').style.display = state.phase === 'playing' ? 'none' : 'inline-block';

      // Zug-Ansicht
      const activePlayer = state.players[state.turnIndex];
      const actionCard = document.getElementById('actionCard');
      if (state.phase === 'playing' && activePlayer && activePlayer.username === me) {
        actionCard.classList.remove('hidden');
        document.getElementById('turnInfo').textContent = `Verbleibende Würfe: ${activePlayer.rollsLeft}`;

        const keptEl = document.getElementById('keptDice');
        keptEl.innerHTML = activePlayer.kept.map(v => `<div class="die kept">${v}</div>`).join('');

        const curEl = document.getElementById('currentDice');
        curEl.innerHTML = '';
        activePlayer.currentRoll.forEach((v, i) => {
          const d = document.createElement('div');
          d.className = 'die' + (selectedIndices.has(i) ? ' selected' : '');
          d.textContent = v;
          d.onclick = () => {
            if (selectedIndices.has(i)) selectedIndices.delete(i);
            else selectedIndices.add(i);
            d.classList.toggle('selected');
          };
          curEl.appendChild(d);
        });

        document.getElementById('rollBtn').disabled = activePlayer.currentRoll.length > 0 || activePlayer.rollsLeft <= 0;
        document.getElementById('keepBtn').disabled = activePlayer.currentRoll.length === 0;
      } else {
        actionCard.classList.add('hidden');
        selectedIndices.clear();
      }

      // Ergebnis-Ansicht
      const resCard = document.getElementById('resultCard');
      if (state.phase === 'result' && state.lastResult) {
        resCard.classList.remove('hidden');
        document.getElementById('resultMessages').innerHTML = state.lastResult.messages.map(m => `<p>${m}</p>`).join('');
      } else {
        resCard.classList.add('hidden');
      }
    });
  </script>
</body>
</html>

Schritt 4: Starten & testen!

Im Terminal eingeben:
Bash

node server.js

Öffne http://localhost:3000 in zwei verschiedenen Browser-Tabs, melde dich mit zwei verschiedenen Namen an und starte die erste Runde!
Wie geht es weiter?

Sobald du das getestet hast, können wir es gemeinsam ausbauen – z. B. mit:

    Schönere Würfel-Grafiken (echte Würfelaugen + kleine Roll-Animation)

    Mehrere Tische / Lobbys mit Einladungslink

    Einsatz-Einstellung oder Reload-Button für leere Geldbörsen

    Online-Hosting (damit deine Freunde über einen echten Link mitspielen können)

Probier es gerne erst mal aus und sag mir, wie es sich anfühlt oder was wir als Erstes anpassen sollen!

Kann ich die Codes von dir auf GitHub Hosten? Wenn ja gib mir entsprechende Dateien und eine Kurzanleitung

Ja – aber mit einer wichtigen Einschränkung:
Auf GitHub Pages selbst läuft der Code nicht, weil GitHub Pages nur statische Dateien (HTML/CSS/JS) ausliefert und keinen Node.js-/Socket.io-Server betreibt.

Du kannst den Code aber auf GitHub speichern (Versionierung) und kostenlos über einen PaaS-Dienst (z. B. Render oder Railway) direkt aus deinem GitHub-Repo hosten.
Ergänzende Dateien für das GitHub-Repo

Damit das Projekt sauber auf GitHub liegt und auf Render/Railway sofort startet, legst du im Hauptordner (hafendirne/) noch diese Dateien an:
1. package.json (mit start-Skript & engines)
JSON
Tree
Code
{
Copy path
name: "hafendirne"
Copy path
version: "1.0.0"
Copy path
description: "Multiplayer-Würfelspiel Hafendirne mit Socket.io"
Copy path
main: "server.js"
Copy path
scripts: {
Copy path
start: "node server.js"
Copy path
engines: {
Copy path
node: ">=18"
Copy path
dependencies: {
Copy path
express: "^4.21.0"
Copy path
socket.io: "^4.8.0"
Copy path
2. .gitignore (wichtig für players.json & node_modules)
Code-Snippet

node_modules/
players.json
.env

    Hinweis: players.json ist im kostenlosen Hosting oft nicht dauerhaft (bei Neustarts/Deploys kann die Datei zurückgesetzt werden). Für echte dauerhafte Kontostände empfiehlt sich später eine kleine Datenbank (z. B. SQLite mit Persistent Disk oder Supabase/PostgreSQL).

3. render.yaml (optional für 1-Click-Deploy auf Render)
YAML
Tree
Code
services:
Copy path
0:
Copy path
type: web
Copy path
name: hafendirne
Copy path
runtime: node
Copy path
plan: free
Copy path
buildCommand: npm install
Copy path
startCommand: npm start
Copy path
Kurzanleitung: GitHub + Live-Hosting

    Ordnerstruktur prüfen
    Directory tree
    Tree
    Code
    hafendirne/
    Copy path
    .gitignore
    Copy path
    package.json
    Copy path
    render.yaml
    Copy path
    server.js
    Copy path
    public/
    Copy path
    index.html
    Copy path

    Auf GitHub pushen
    Bash

    git init
    git add .
    git commit -m "Initial Hafendirne multiplayer app"
    git branch -M main
    git remote add origin https://github.com/<DEIN-USER>/hafendirne.git
    git push -u origin main

    Live hosten (z. B. Render)

        Bei Render einloggen → New + → Web Service → GitHub-Repo hafendirne verbinden.

        Build Command: npm install

        Start Command: npm start

        Deploy starten → du bekommst eine öffentliche [https://...onrender.com](https://...onrender.com)-URL zum Teilen.

Sicherheits-Check für den Produktivbetrieb

In unserem ersten Entwurf aus server.js werden Passwörter noch im Klartext in players.json gespeichert. Vor einem öffentlichen Link mit Freunden solltest du sie mindestens hashen (z. B. mit crypto.scryptSync / bcrypt) oder auf einen Auth-Anbieter wechseln.

Was ist denn die einfachste Möglichkeit das zu hosten? Ich arbeite von einem Handy aus aktuell

Vom Handy aus ist GitHub + Render (Web-Browser) der einfachste Weg, wenn du bei unserem Node.js-/Socket.io-Server bleiben willst – ganz ohne Terminal oder Laptop.
1. Dateien direkt im Handy-Browser auf GitHub anlegen

    Öffne github.com im mobilen Browser und erstelle ein neues Repository (z. B. hafendirne).

    Tippe auf Add file → Create new file und lege die Dateien nacheinander an:

        package.json

        .gitignore

        render.yaml

        server.js

        public/index.html (durch Eingabe von public/index.html als Dateinamen legt GitHub den Ordner automatisch an)

2. Auf Render verbinden & deployen
   
YouTube

    Öffne dashboard.render.com im Browser und logge dich mit deinem GitHub-Account ein.
       
    YouTube

    New + → Web Service → Repository hafendirne auswählen.
       
    YouTube

    Prüfe Build- und Start-Befehl (npm install / npm start) und starte das Deploy.

    Nach ein paar Minuten bekommst du den Link zum Teilen.
       
    YouTube

(Hinweis: Glitch – früher ein beliebter Handy-Spielplatz für Node-Apps – hat sein Hosting eingestellt, daher lohnt sich der Umweg über Render.)
Wann ein noch einfacherer Handy-Weg Sinn ergibt

    Browser-IDE (z. B. Replit): Gut, wenn du Code direkt im Browser bearbeiten und testen willst – bei Deployments/Hosting solltest du dort allerdings die aktuellen Tarif- und Kontingentbedingungen im Blick behalten.
       
    AppInstitute

    Ohne eigenen Server (nur statisch + Firebase/Supabase): Wenn du gar keinen Node-Server hosten willst, kannst du das Frontend rein statisch deployen (z. B. GitHub Pages) und Login + Geldbörsen über eine gehostete Datenbank/Auth abwickeln – dafür müssten wir die Echtzeit-Logik aber umbauen.

so ich sitze jetzt an einem pc (windows), wie kann ich das jetzt am einfachsten erstmal testen, ohne es gleich online zu hosten?

Auf Windows ist der schnellste Weg Node.js installieren, die Dateien in einen Ordner legen und lokal über localhost:3000 starten.
1. Node.js installieren

    Lade dir den LTS-Installer von nodejs.org herunter und installiere ihn (Standardoptionen reichen).

    Öffne die Eingabeaufforderung (cmd) oder PowerShell und prüfe:
    PowerShell

    node -v
    npm -v

    (Falls noch offen, Terminal nach der Installation einmal neu starten.)

2. Projektordner & Dateien anlegen

Lege z. B. auf dem Desktop den Ordner hafendirne an und darin public:
Directory tree
Tree
Code
hafendirne/
Copy path
package.json
Copy path
server.js
Copy path
public/
Copy path
index.html
Copy path

Kopiere die jeweiligen Codes aus unseren vorherigen Nachrichten in package.json, server.js und public/index.html.
3. Abhängigkeiten installieren & Server starten

Im Terminal in den Ordner wechseln:
PowerShell

cd Desktop\hafendirne
npm install
npm start

Sobald Hafendirne läuft auf http://localhost:3000 erscheint, läuft dein lokaler Server.
4. Multiplayer lokal testen

    Zwei Tabs auf dem PC: Öffne zweimal http://localhost:3000 und logge dich mit zwei verschiedenen Namen ein.

    Bonus (Handy im selben WLAN): Prüfe mit ipconfig deine lokale IPv4-Adresse (z. B. 192.168.178.25) und rufe auf dem Handy [http://192.168.178.25:3000](http://192.168.178.25:3000) auf. Falls die Seite nicht lädt, lässt die Windows-Firewall Port 3000 im privaten Netzwerk noch nicht durch.

(Tipp: Zum Beenden im Terminal einfach Strg + C drücken.)

kannst du mir die dateien mit dem code zum dowload geben?

Your ZIP archive and project files are ready
ZIP-Symbol
hafendirne-starter
 ZIP 
JS-Symbol
hafendirne/server
 JS 
YAML-Symbol
hafendirne/render
 YAML 
JSON-Symbol
hafendirne/package
 JSON 
HTML-Symbol
hafendirne/public/index
 HTML 

Am bequemsten lädst du dir hafendirne-starter.zip herunter und entpackst den Ordner hafendirne auf deinem Windows-PC (alternativ kannst du die Einzeldateien direkt herunterladen und in die passende Struktur legen).
Enthaltene Dateien

    package.json

    render.yaml

    server.js

    public/index.html

(Hinweis: .gitignore wurde im ZIP-Export aus Kompatibilitätsgründen ausgelassen – bei Bedarf kannst du eine .gitignore mit node_modules/, players.json und .env ergänzen.)
Schnellstart auf Windows

    Entpacke hafendirne-starter.zip (z. B. auf den Desktop).

    Öffne PowerShell/CMD im entpackten Ordner hafendirne.

    Führe aus:
    PowerShell

    npm install
    npm start

    Öffne http://localhost:3000 in zwei Browser-Tabs zum Testen.

das hat geklappt. jetzt würde ich gerne die mechnik und das layout etwas verbessern. erstmal sollte man nach der anmeldung noch einem "Tisch" beitreten. Dann sollte das würfeln etwas animiert werden und vor allem für alle spieler live sichtbar sein

Super, dass der erste Test direkt geklappt hat! Das sind genau die richtigen nächsten Schritte, damit es sich wie ein richtiges Online-Spiel anfühlt.

Ich habe dir server.js und public/index.html komplett überarbeitet und dabei alle drei Wünsche eingebaut:

    Tisch-System (Lobby-Browser): Nach der Anmeldung landest du in einer Lobby. Du kannst entweder einen neuen Tisch erstellen (mit eigenem Namen, z. B. „Kajüte 1“) oder einem bestehenden Tisch beitreten. Jeder Tisch hat seinen eigenen Pot, eigenen Spielstatus und eigene Spielerliste.

    Live-Würfel für alle sichtbar: Sobald der aktive Spieler würfelt oder Würfel beiseitelegt, sehen alle anderen am Tisch das in Echtzeit im großen Würfelbereich in der Mitte (nur der aktive Spieler kann die Würfel anklicken und Aktionen auslösen).

    Echte Würfelaugen + Roll-Animation: Statt einfacher Zahlen gibt es jetzt klassische Würfelaugen (Pips) und beim Würfeln wird eine kurze Wackel-/Roll-Animation bei allen Spielern gleichzeitig abgespielt.

Ich erstelle dir direkt die aktualisierte ZIP-Datei sowie die beiden Einzeldateien zum Download.

Hier ist die neue Version v2 zum Download:

    hafendirne-v2.zip (komplettes Projekt)
    ZIP-Symbol
    hafendirne-v2
     ZIP 

    Einzeldateien zum direkten Ersetzen in deinem bestehenden Ordner:

        server.js 
        JS-Symbol
        hafendirne/server
         JS 

        public/index.html 
        HTML-Symbol
        hafendirne/public/index
         HTML 

        package.json 
        JSON-Symbol
        hafendirne/package
         JSON 

So startest du das Update

Wenn du deinen alten Ordner behältst, reicht es, server.js und public/index.html zu überschreiben. npm install musst du nicht erneut ausführen – einfach den laufenden Server mit Strg + C stoppen und mit npm start neu starten.
Was neu ist

    Tisch-Lobby: Nach der Anmeldung landest du in einer Tisch-Übersicht. Ein Standard-Tisch („Zum rostigen Anker“) ist schon da, du kannst aber jederzeit eigene Tische erstellen oder wieder zur Lobby zurückkehren.

    Live-Würfel für alle: Alle Spieler am selben Tisch sehen den aktuellen Wurf und die bereits beiseitegelegten Würfel live auf dem grünen Filztisch.

    Animation & echte Würfelaugen: Beim Würfeln erscheint bei allen am Tisch gleichzeitig eine kurze Roll-Animation, und der allerletzte Wurf eines Spielers bleibt ca. 1,1 Sekunden sichtbar, bevor automatisch der nächste Spieler an die Reihe kommt.

Probier es gerne mit zwei Browser-Tabs aus! Wenn du danach noch Ideen hast (z. B. ein Klang-Effekt beim Würfeln, eine Runden-Historie, oder ein Reload-Button für leere Geldbörsen), bauen wir das direkt als Nächstes ein.

jetzt erstmal noch die möglichkeit das online zu hosten. Was ist da die einfachste möglichkeit?

Für das aktuelle Setup (Node.js + Socket.io) ist GitHub + Render (Free Web Service) weiterhin die einfachste und günstigste Option – vor allem, weil du schon render.yaml im Paket hast und keine Kreditkarte nötig ist.
Schritt-für-Schritt (ca. 5–10 Minuten)

    Repo auf GitHub anlegen & hochladen: Erstelle ein neues Repository (z. B. hafendirne) und lade die Dateien aus hafendirne-v2.zip hoch (package.json, render.yaml, server.js, public/index.html; node_modules/ und players.json nicht hochladen).

    Auf Render verbinden: Im Render-Dashboard auf New + → Web Service gehen, das GitHub-Repo auswählen und den Free-Plan wählen.

    Build & Start prüfen: Build Command npm install, Start Command npm start (bzw. über render.yaml).

    Link teilen: Nach dem Deploy bekommst du eine [https://...onrender.com](https://...onrender.com)-URL mit TLS.

Wichtige Stolpersteine im Free-Tier

    Ruhezustand (Spin-down): Nach 15 Minuten ohne Traffic schläft der Service ein; der nächste Aufruf dauert dann grob eine Minute.

    Geldbörsen (players.json): Lokale Dateien im Free-Tier sind bei Redeploys oder Neustarts nicht dauerhaft gesichert. Für einen entspannten Freundeskreis reicht das zum Testen; für echte Langzeit-Kontostände lohnt sich später eine externe DB.

Alternative (falls dir der Schlafmodus zu nervig ist)

    Railway: Unterstützt ebenfalls Node.js-Apps, hat einen Free-Plan zum Ausprobieren, schläft bei Inaktivität aber ebenfalls ein (Always-on gibt es erst in kostenpflichtigen Tarifen).

die website wurde nun erstellt, aber ist nicht abrufbar, was ist da falsch? https://hafendirne.onrender.com

Dass [https://hafendirne.onrender.com](https://hafendirne.onrender.com) nicht abrufbar ist, liegt bei Render fast immer an einem fehlgeschlagenen Build/Start, einem falschen Port-Binding, einem noch laufenden Deploy oder dem Ruhezustand des Free-Plans – öffentlich erreichbar ist die Domain aktuell nicht.
Die wahrscheinlichsten Ursachen (passend zu unserem Code)

    Build oder Start fehlgeschlagen: Wenn package.json im falschen Unterordner liegt oder npm start crasht, geht der Service nicht „Live“.

    Falsches Host-/Port-Binding: Render erwartet Web-Services auf 0.0.0.0 und dem Port aus process.env.PORT (unser server.js nutzt process.env.PORT || 3000, was grundsätzlich passt, solange kein zweiter Listener blockiert).

    Free-Plan Spin-up / Suspend: Nach Inaktivität braucht der erste Aufruf spürbar Zeit, oder der Dienst ist pausiert/gesperrt.

    Repository-Struktur: Wenn du hafendirne-v2.zip entpackt und den Überordner hafendirne/ statt dessen Inhalt ins Repo gelegt hast, findet Render package.json evtl. nicht im Root.

Schritt-für-Schritt-Diagnose im Render-Dashboard
1
Deploy-Status und Events prüfen
Render Dashboard → hafendirne

Öffne deinen Service auf dashboard.render.com und prüfe Events sowie Deploys auf den letzten Eintrag.
Verification: Der aktuellste Deploy steht auf Live (nicht Build failed, Deploy failed oder In progress).
2
Logs auf Fehler durchsuchen
Reiter Logs

Schau ans Ende der Build- und Runtime-Logs nach MODULE_NOT_FOUND, ENOENT, EADDRINUSE oder einem Exit-Code ungleich 0.
Verification: Du siehst die Ausgabe Hafendirne läuft auf http://localhost:... ohne direkten Absturz danach.
3
Root Directory und Start-Befehl abgleichen
Settings

Prüfe, ob Root Directory leer ist (falls die Dateien direkt im Repo-Root liegen) und Start Command auf npm start steht.
Verification: Nach Manual Deploy → Clear build cache & deploy läuft npm install sauber durch.
4
Domain und Wartungsmodus prüfen
Settings & Overview

Kontrolliere, ob Maintenance Mode aus ist und die URL exakt mit der im Dashboard angezeigten onrender.com-Adresse übereinstimmt.
Verification: Ein Neu Laden im Inkognito-Tab lädt die Login-Maske von Hafendirne statt eines Timeouts oder 404.

Wenn du die genaue Fehlermeldung aus den Render-Logs (oder einen Screenshot davon) hier einfügst, können wir die Ursache direkt punktgenau beheben.

imrepository liegen alle dateien im selben ordner liegt es daran?

Ja, genau das ist ein klassischer Grund – vor allem wegen public/index.html.

In unserem Code aus server.js steht:
JavaScript

app.use(express.static(path.join(__dirname, 'public')));

Wenn alle Dateien im selben Ordner (also direkt im Repo-Root) liegen statt in public/index.html, findet Express die index.html nicht – bei einem Aufruf von / bekommst du dann typischerweise 404 / Cannot GET /, selbst wenn der Node-Server an sich gestartet ist.
So behebst du es

    Lege im Repository den Ordner public/ an und verschiebe index.html dort hinein.

    Die Struktur sollte so aussehen:

        package.json

        server.js

        render.yaml

        .gitignore (optional)

        public/index.html

    Commit/Push auf GitHub und auf Render Manual Deploy (oder Clear build cache & deploy) auslösen.

Kurzcheck in den Render-Logs

Falls es nach dem Verschieben immer noch nicht geht, schau im Reiter Logs nach:

    Steht dort Hafendirne läuft auf http://localhost:...? Dann läuft der Server jetzt und du solltest die Seite sehen.

    Steht dort ein Fehler beim npm install oder Cannot find module? Dann kopiere die letzten 10–15 Log-Zeilen hier rein.

lass uns jetzt in dem index an der seite einmal kurz die regeln anzeigen. zudem eine möglichkeit einbauen sich mit dem selben nutzer noch einmal anzumeldem. außerdem startkapital auf 25 dublonen reduzieren.

Super, die drei Änderungen sind schnell und sauber umgesetzt!

    Startkapital auf 25 Dublonen reduziert (START_BALANCE = 25 in server.js + Text in index.html).

    Kurzregeln an der Seite (in public/index.html als zweispaltiges Layout mit einer kompakten Seitenleiste rechts – auf kleinen Bildschirmen/Handys rutscht sie automatisch sauber nach unten).

    Mit demselben Nutzer erneut anmelden / Account wechseln:

        Im Header gibt es jetzt einen Button „Abmelden / Wechseln“, mit dem du jederzeit zurück zum Login kommst (auch wenn du noch in der Lobby oder nach einer Runde am Tisch bist), um dich mit demselben oder einem anderen Namen neu anzumelden.

        Auf dem Server war der erneute Login mit demselben Namen & Passwort bereits vorgesehen – zusätzlich fängt server.js jetzt auch sauber ab, wenn derselbe Nutzer während einer laufenden Runde seine Verbindung aktualisiert.

Ich generiere dir die aktualisierten Dateien (server.js, public/index.html und hafendirne-v3.zip) zum direkten Download.

Hier ist die aktualisierte Version v3 zum Download:

    hafendirne-v3.zip (komplettes Projekt)
    ZIP-Symbol
    hafendirne-v3
     ZIP 

    Einzeldateien zum direkten Ersetzen in deinem Ordner bzw. GitHub-Repository:

        server.js 
        JS-Symbol
        hafendirne/server
         JS 

        public/index.html 
        HTML-Symbol
        hafendirne/public/index
         HTML 

        package.json 
        JSON-Symbol
        hafendirne/package
         JSON 

Wenn du es auf GitHub/Render aktualisierst, achte darauf, index.html wieder in den Ordner public/ zu legen. Danach auf Render einfach ein neues Deploy auslösen (bzw. lokal mit Strg + C stoppen und npm start neu starten).

(Hinweis: Bereits in players.json gespeicherte Konten behalten ihren alten Stand – nur neue Nutzer starten direkt mit 25 Dublonen.)


Gemini ist eine KI und kann Fehler machen, auch bei Informationen über Personen. Datenschutz und GeminiWird in einem neuen Fenster geöffnet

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

hafendirne/server.js
hafendirne/server.js wird angezeigt.
