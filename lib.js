'use strict';
const crypto = require('crypto');

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const name = (room, seat) => (room.seats[seat] && room.seats[seat].name) || `Player ${seat + 1}`;

// Draw `n` items from a room's rotating deck. When it runs low it is refilled
// with a fresh shuffle, leaving out what was just used, so restarts feel new.
function draw(room, pool, n, recent = []) {
  if (room.deck.length < n) {
    const skip = new Set(recent.concat(room.deck));
    room.deck = room.deck.concat(shuffle(pool.filter((x) => !skip.has(x))));
  }
  return room.deck.splice(0, n);
}

module.exports = { shuffle, name, draw, randomInt: crypto.randomInt };
