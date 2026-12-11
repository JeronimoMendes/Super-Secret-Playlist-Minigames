'use strict';
// Musical Codes: a 2-player co-op word game.
// Each player holds a secret key for the same 25 cards. Players alternate:
// one gives a one-word clue, the other guesses against the clue-giver's key.
// Together you must find all 15 secret tracks before the set (9 clues) ends.
const WORDS = require('../data/words');
const { shuffle, name, draw, randomInt } = require('../lib');

const ROUNDS = 9;

// [key for player 1, key for player 2]: g = secret track, x = scratched record, n = B-side.
// Each key has 9 tracks and 3 scratched records; 15 distinct tracks in total.
const KEY_PAIRS = [
  ...Array(3).fill('gg'), ...Array(5).fill('gn'), ...Array(5).fill('ng'),
  'gx', 'xg', 'xx', 'xn', 'nx', ...Array(7).fill('nn'),
];

function startGame(room) {
  const keys = shuffle(KEY_PAIRS);
  const dealt = draw(room, WORDS, 25, room.dealt || []);
  room.dealt = dealt;
  room.cards = dealt.map((c, i) => ({
    w: c.w, tag: c.tag, sub: c.sub,
    key: keys[i].split(''),
    found: false, scratched: false, bside: [false, false],
  }));
  room.giver = randomInt(2);
  room.clue = null;
  room.guesses = 0;
  room.roundsLeft = ROUNDS;
  room.status = 'playing'; // playing | won | lost
  room.log = [];
  room.game += 1;
}

function create(room) {
  room.deck = shuffle(WORDS);
  startGame(room);
}

const remaining = (room, seat) => room.cards.filter((c) => c.key[seat] === 'g' && !c.found).length;
const totalFound = (room) => room.cards.filter((c) => c.found).length;

function view(room, seat) {
  const over = room.status !== 'playing';
  return {
    game: room.game,
    giver: room.giver,
    clue: room.clue,
    guesses: room.guesses,
    roundsLeft: room.roundsLeft,
    rounds: ROUNDS,
    status: room.status,
    found: totalFound(room),
    left: [remaining(room, 0), remaining(room, 1)],
    log: room.log.slice(-40),
    cards: room.cards.map((c) => ({
      w: c.w, tag: c.tag, sub: c.sub,
      found: c.found, scratched: c.scratched, bside: c.bside,
      mine: seat >= 0 ? c.key[seat] : null,
      keys: over ? c.key : null,
    })),
  };
}

function endTurn(room) {
  room.clue = null;
  room.guesses = 0;
  if (room.status !== 'playing') return;
  if (room.roundsLeft <= 0) {
    room.status = 'lost';
    room.log.push(`The set is over — ${15 - totalFound(room)} tracks stayed secret.`);
    return;
  }
  const next = 1 - room.giver;
  if (remaining(room, next) > 0) room.giver = next;
}

function act(room, seat, body) {
  const { type } = body;
  if (type === 'newGame') {
    startGame(room);
    room.log.push(`${name(room, seat)} dealt a new board.`);
    return null;
  }
  if (room.status !== 'playing') return 'The game is over — deal a new board.';
  if (!room.seats[0] || !room.seats[1]) return 'Wait for your partner to join.';
  const guesser = 1 - room.giver;

  if (type === 'clue') {
    if (seat !== room.giver) return 'It’s your partner’s turn to give a clue.';
    if (room.clue) return 'A clue is already in play.';
    const word = String(body.word || '').trim().slice(0, 40);
    const num = Math.max(0, Math.min(9, parseInt(body.num, 10) || 0));
    if (!word) return 'Clue needs a word.';
    room.clue = { word, num, by: seat };
    room.guesses = 0;
    room.roundsLeft -= 1;
    room.log.push(`${name(room, seat)}: “${word}” for ${num}`);
    return null;
  }

  if (type === 'stop') {
    if (seat !== guesser || !room.clue) return 'Nothing to stop.';
    if (room.guesses < 1) return 'Make at least one guess first.';
    room.log.push(`${name(room, seat)} stopped guessing.`);
    endTurn(room);
    return null;
  }

  if (type === 'reveal') {
    if (seat !== guesser) return 'Your partner is guessing this turn.';
    if (!room.clue) return 'Wait for your partner’s clue.';
    const card = room.cards[Number(body.index)];
    if (!card) return 'No such card.';
    if (card.found || card.bside[room.giver]) return 'That card is already out.';
    room.guesses += 1;
    const k = card.key[room.giver];

    if (k === 'x') {
      card.scratched = true;
      room.status = 'lost';
      room.clue = null;
      room.log.push(`${name(room, seat)} picked “${card.w}” — a scratched record. Game over.`);
      return null;
    }
    if (k === 'n') {
      card.bside[room.giver] = true;
      room.log.push(`${name(room, seat)} picked “${card.w}” — a B-side for ${name(room, room.giver)}.`);
      endTurn(room);
      return null;
    }
    card.found = true;
    room.log.push(`${name(room, seat)} found “${card.w}”!`);
    if (totalFound(room) === 15) {
      room.status = 'won';
      room.clue = null;
      room.log.push(`All 15 secret tracks found with ${room.roundsLeft} clue${room.roundsLeft === 1 ? '' : 's'} to spare!`);
      return null;
    }
    if (remaining(room, room.giver) === 0) {
      room.log.push(`${name(room, room.giver)} has no secret tracks left.`);
      endTurn(room);
    }
    return null;
  }
  return 'Unknown action.';
}

module.exports = { page: 'codes.html', create, view, act };
