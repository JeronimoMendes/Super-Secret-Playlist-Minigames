'use strict';
// Two Truths & a Track: each round is about one artist or song. Both players see
// three statements, two true and one false, and race to spot the lie. The
// reveal explains the truth and plays that artist's track.
const ROUNDS_DATA = require('../data/truths');
const TRACKS = require('../data/tracks');
const { shuffle, draw } = require('../lib');

const ROUNDS = 8;
const COUNTDOWN_MS = 3000;
const ANSWER_MS = 25000;
const REVEAL_MS = 20000;

const trackById = Object.fromEntries(TRACKS.map((t) => [t.id, t]));

function clearTimer(room) {
  clearTimeout(room.timer);
  room.timer = null;
}
function later(room, ms, fn) {
  clearTimer(room);
  room.timer = setTimeout(() => {
    room.timer = null;
    fn();
    room.notify();
  }, ms);
}

function resetGame(room) {
  clearTimer(room);
  room.phase = 'lobby'; // lobby | playing | reveal | over
  room.round = 0;
  room.scores = [0, 0];
  room.ready = [false, false];
  room.history = [];
  room.game += 1;
}

function create(room) {
  room.deck = shuffle(ROUNDS_DATA);
  room.q = null;
  resetGame(room);
}

function newRound(room) {
  room.round += 1;
  const [data] = draw(room, ROUNDS_DATA, 1, room.q ? [room.q.data] : []);
  // two of the round's true statements, picked at random, plus the lie
  const truths = shuffle(data.statements.filter((s) => s.true)).slice(0, 2);
  const lie = data.statements.find((s) => !s.true);
  const statements = shuffle([...truths, lie]);
  room.q = { data, statements, lie: statements.indexOf(lie), track: trackById[data.trackId] };
  room.answers = [null, null];
  room.next = [false, false];
  room.phase = 'playing';
  room.startAt = Date.now() + COUNTDOWN_MS;
  room.deadline = room.startAt + ANSWER_MS;
  later(room, room.deadline - Date.now(), () => reveal(room));
}

function reveal(room) {
  clearTimer(room);
  room.phase = 'reveal';
  // speed bonus for the fastest correct answer
  const correct = room.answers.map((a, i) => (a && a.correct ? i : -1)).filter((i) => i >= 0);
  if (correct.length) {
    const fastest = correct.reduce((x, y) => (room.answers[x].ms <= room.answers[y].ms ? x : y));
    room.answers[fastest].first = true;
    room.answers[fastest].points += 100;
  }
  room.answers.forEach((a, i) => { if (a) room.scores[i] += a.points; });
  room.history.push({ q: room.q, answers: room.answers });
  room.revealAt = Date.now();
  later(room, REVEAL_MS, () => advance(room));
}

function advance(room) {
  if (room.round >= ROUNDS) {
    clearTimer(room);
    room.phase = 'over';
  } else newRound(room);
}

function view(room, seat) {
  const q = room.q;
  const active = q && (room.phase === 'playing' || room.phase === 'reveal');
  const revealed = room.phase === 'reveal' || room.phase === 'over';
  const answers = (room.answers || [null, null]).map((a, i) => {
    if (!a) return null;
    if (revealed) return a;
    // mid-round: your own pick and time, but not whether it was right (that
    // would give the lie away); for the partner only that they answered
    if (i === seat) return { choice: a.choice, ms: a.ms };
    return { answered: true };
  });
  return {
    game: room.game,
    phase: room.phase,
    round: room.round,
    rounds: ROUNDS,
    scores: room.scores,
    ready: room.ready,
    next: room.next || [false, false],
    subject: active ? q.data.subject : null,
    // the true/false flags and sources only travel once the round is revealed
    statements: active
      ? q.statements.map((s) => (room.phase === 'reveal' ? { text: s.text, true: s.true, source: s.source || null } : { text: s.text }))
      : [],
    lie: room.phase === 'reveal' ? q.lie : null,
    explanation: room.phase === 'reveal' ? q.data.explanation : null,
    track: room.phase === 'reveal' && q.track ? { title: q.track.title, artist: q.track.artist, id: q.track.id } : null,
    // cued (under a mask) while guessing so it can start right at the reveal
    uri: active && q.track ? `spotify:track:${q.track.id}` : null,
    answers,
    startAt: room.startAt,
    deadline: room.deadline,
    answerMs: ANSWER_MS,
    revealMs: REVEAL_MS,
    revealAt: room.revealAt,
    history: room.phase === 'over'
      ? room.history.map((h) => ({
        subject: h.q.data.subject,
        lie: h.q.statements[h.q.lie].text,
        title: h.q.track && h.q.track.title,
        artist: h.q.track && h.q.track.artist,
        id: h.q.data.trackId,
        answers: h.answers,
      }))
      : [],
  };
}

function act(room, seat, body) {
  const { type } = body;
  const both = room.seats[0] && room.seats[1];

  if (type === 'ready') {
    if (room.phase !== 'lobby') return null;
    room.ready[seat] = true;
    if (both && room.ready[0] && room.ready[1]) newRound(room);
    return null;
  }
  if (type === 'again') {
    if (room.phase !== 'over') return null;
    resetGame(room);
    room.ready[seat] = true;
    return null;
  }
  if (type === 'answer') {
    if (room.phase !== 'playing') return 'Not now.';
    const now = Date.now();
    if (now < room.startAt) return 'Get ready…';
    if (room.answers[seat]) return 'You already answered.';
    const i = Number(body.choice);
    if (!(Number.isInteger(i) && i >= 0 && i < room.q.statements.length)) return 'No such statement.';
    const ms = now - room.startAt;
    const correct = i === room.q.lie;
    const points = correct ? Math.max(100, Math.round(1000 - (900 * ms) / ANSWER_MS)) : 0;
    room.answers[seat] = { choice: i, ms, correct, points, first: false };
    const others = [0, 1].filter((p) => room.seats[p]);
    if (others.every((p) => room.answers[p])) reveal(room);
    return null;
  }
  if (type === 'next') {
    if (room.phase !== 'reveal') return null;
    room.next[seat] = true;
    if ((!room.seats[0] || room.next[0]) && (!room.seats[1] || room.next[1])) advance(room);
    return null;
  }
  return 'Unknown action.';
}

module.exports = { page: 'truths.html', create, view, act };
