'use strict';
// Name That Intro: both players hear the same song at the same moment and race
// to pick it from four options. Faster correct answers score more.
const TRACKS = require('../data/tracks');
const { shuffle, draw } = require('../lib');

const ROUNDS = 10;
const COUNTDOWN_MS = 3000;
const ANSWER_MS = 20000;
const LOAD_TIMEOUT_MS = 8000;
const REVEAL_MS = 15000;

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
  room.phase = 'lobby'; // lobby | loading | playing | reveal | over
  room.round = 0;
  room.scores = [0, 0];
  room.ready = [false, false];
  room.history = [];
  room.game += 1;
}

function create(room) {
  room.deck = shuffle(TRACKS);
  room.track = null;
  resetGame(room);
}

function newRound(room) {
  room.round += 1;
  const [track] = draw(room, TRACKS, 1, room.track ? [room.track] : []);
  room.track = track;
  const others = shuffle(TRACKS.filter((t) => t !== track)).slice(0, 3);
  room.choices = shuffle([track, ...others]);
  room.answers = [null, null];
  room.loaded = [false, false];
  room.next = [false, false];
  room.phase = 'loading';
  later(room, LOAD_TIMEOUT_MS, () => startPlaying(room)); // don't wait forever on a slow player
}

function startPlaying(room) {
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
  room.history.push({ track: room.track, answers: room.answers });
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
  const t = room.track;
  const revealed = room.phase === 'reveal' || room.phase === 'over';
  const answers = (room.answers || [null, null]).map((a, i) => {
    if (!a) return null;
    if (revealed || i === seat) return a;
    return { answered: true }; // don't leak the partner's pick mid-round
  });
  return {
    game: room.game,
    phase: room.phase,
    round: room.round,
    rounds: ROUNDS,
    scores: room.scores,
    ready: room.ready,
    next: room.next || [false, false],
    uri: t && room.phase !== 'lobby' ? `spotify:track:${t.id}` : null,
    choices: room.phase === 'lobby' || !room.choices ? [] : room.choices.map((c) => ({ title: c.title, artist: c.artist })),
    answer: revealed && t ? room.choices.indexOf(t) : null,
    answers,
    startAt: room.startAt,
    deadline: room.deadline,
    answerMs: ANSWER_MS,
    revealMs: REVEAL_MS,
    revealAt: room.revealAt,
    history: room.phase === 'over'
      ? room.history.map((h) => ({ title: h.track.title, artist: h.track.artist, id: h.track.id, answers: h.answers }))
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
  if (type === 'loaded') {
    if (room.phase !== 'loading' || Number(body.round) !== room.round) return null;
    room.loaded[seat] = true;
    if (room.loaded[0] && room.loaded[1]) startPlaying(room);
    return null;
  }
  if (type === 'answer') {
    if (room.phase !== 'playing') return 'Not now.';
    const now = Date.now();
    if (now < room.startAt) return 'Wait for the music!';
    if (room.answers[seat]) return 'You already answered.';
    const i = Number(body.choice);
    if (!(i >= 0 && i < room.choices.length)) return 'No such choice.';
    const ms = now - room.startAt;
    const correct = room.choices[i] === room.track;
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

module.exports = { page: 'intro.html', create, view, act };
