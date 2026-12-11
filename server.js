'use strict';
// Minigames server: rooms for two players, live updates over Server-Sent Events.
// Each game lives in games/<kind>.js and exposes { page, create, view, act }.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const GAMES = {
  codes: require('./games/codes'),
  intro: require('./games/intro'),
  truths: require('./games/truths'),
};

const PORT = Number(process.env.PORT) || 3000;
const ROOM_TTL_MS = 24 * 60 * 60 * 1000;
const PAGES = Object.fromEntries(
  ['index.html', 'codes.html', 'intro.html', 'truths.html'].map((f) => [f, fs.readFileSync(path.join(__dirname, 'public', f))]),
);

const rooms = new Map();

function newCode() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code;
  do {
    code = Array.from({ length: 4 }, () => letters[crypto.randomInt(letters.length)]).join('');
  } while (rooms.has(code));
  return code;
}

function createRoom(kind) {
  const room = {
    code: newCode(), kind, game: 0, seats: [null, null], clients: new Set(), touched: Date.now(),
  };
  room.notify = () => broadcast(room);
  GAMES[kind].create(room);
  rooms.set(room.code, room);
  return room;
}

const online = (room, seat) => [...room.clients].some((c) => c.seat === seat);
const playerName = (room, seat) => (room.seats[seat] && room.seats[seat].name) || `Player ${seat + 1}`;

function claimSeat(room, token, wanted) {
  let seat = room.seats.findIndex((s) => s && s.token === token);
  if (seat === -1) seat = room.seats.findIndex((s) => !s);
  // a returning player on a new device can take over a seat whose owner is offline
  if (seat === -1) seat = room.seats.findIndex((s, i) => !online(room, i));
  if (seat === -1) return -1;
  const prev = room.seats[seat];
  room.seats[seat] = { token, name: wanted || (prev && prev.token === token && prev.name) || `Player ${seat + 1}` };
  return seat;
}

function view(room, seat) {
  return {
    code: room.code,
    kind: room.kind,
    you: seat,
    serverNow: Date.now(),
    players: [0, 1].map((i) => ({ name: playerName(room, i), joined: !!room.seats[i], online: online(room, i) })),
    ...GAMES[room.kind].view(room, seat),
  };
}

function broadcast(room) {
  for (const c of room.clients) c.res.write(`data: ${JSON.stringify(view(room, c.seat))}\n\n`);
}

function act(room, seat, body) {
  if (body.type === 'name') {
    const n = String(body.name || '').trim().slice(0, 20);
    if (seat < 0 || !n) return 'Cannot rename.';
    room.seats[seat].name = n;
    return null;
  }
  if (seat < 0) return 'You are watching — both seats are taken.';
  return GAMES[room.kind].act(room, seat, body);
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

function html(res, file) {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
  res.end(PAGES[file]);
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > 10_000) req.destroy();
    });
    req.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const parts = url.pathname.split('/').filter(Boolean);

  if (url.pathname === '/health') return json(res, 200, { ok: true, rooms: rooms.size });

  if (parts[0] === 'api') {
    if (req.method === 'POST' && parts[1] === 'rooms' && parts.length === 2) {
      const { kind } = await readBody(req);
      if (!GAMES[kind]) return json(res, 400, { error: 'Unknown game.' });
      return json(res, 200, { code: createRoom(kind).code });
    }
    const room = rooms.get(String(parts[2] || '').toUpperCase());
    if (parts[1] !== 'rooms' || !room) return json(res, 404, { error: 'Room not found.' });
    room.touched = Date.now();

    if (req.method === 'HEAD' && parts[3] === 'events') {
      res.writeHead(200);
      return res.end();
    }
    if (req.method === 'GET' && parts[3] === 'events') {
      const token = String(url.searchParams.get('token') || '').slice(0, 64);
      if (!token) return json(res, 400, { error: 'Missing token.' });
      const wanted = String(url.searchParams.get('name') || '').trim().slice(0, 20);
      const seat = claimSeat(room, token, wanted);
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-store',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      });
      const client = { res, token, seat };
      room.clients.add(client);
      broadcast(room);
      req.on('close', () => {
        room.clients.delete(client);
        broadcast(room);
      });
      return;
    }
    if (req.method === 'POST' && parts[3] === 'action') {
      const body = await readBody(req);
      const seat = room.seats.findIndex((s) => s && s.token === body.token);
      const error = act(room, seat, body || {});
      if (error) return json(res, 400, { error });
      broadcast(room);
      return json(res, 200, { ok: true });
    }
    return json(res, 404, { error: 'Not found.' });
  }

  // pages: /, /codes, /intro, /truths, and invite links /r/CODE (served as that room's game)
  if (parts[0] === 'r' && parts[1]) {
    const room = rooms.get(parts[1].toUpperCase());
    return html(res, room ? GAMES[room.kind].page : 'index.html');
  }
  if (parts[0] === 'codes') return html(res, 'codes.html');
  if (parts[0] === 'intro') return html(res, 'intro.html');
  if (parts[0] === 'truths') return html(res, 'truths.html');
  return html(res, 'index.html');
});

setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms) {
    if (room.clients.size === 0 && now - room.touched > ROOM_TTL_MS) {
      clearTimeout(room.timer);
      rooms.delete(code);
    }
    for (const c of room.clients) c.res.write(': ping\n\n');
  }
}, 25_000);

server.listen(PORT, () => console.log(`Minigames listening on :${PORT}`));
