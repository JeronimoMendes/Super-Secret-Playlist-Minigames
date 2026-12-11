# Music Minigames

Two-player music games played over the network. Make a room, send the link to a
friend, play from two devices.

| Game | Path | |
|---|---|---|
| **Musical Codes** | `/codes` | Co-op word game. Each player holds a secret key; give one-word clues so your partner finds all 15 secret tracks within 9 clues. |
| **Name That Intro** | `/intro` | Versus. Both players hear the same song at the same moment and pick it from four options. Faster right answers score more; 10 songs per game. |
| **Two Truths & a Track** | `/truths` | Versus. Three statements about an artist or song, one of them false. Spot the lie fast for more points; the reveal explains the truth and plays the song. 8 rounds per game. |

No dependencies: plain Node.js, live updates over Server-Sent Events. Rooms live
in memory and are dropped after 24 h without visitors.

## Run locally

    node server.js        # http://localhost:3000

## Deploy on Coolify

1. **+ New → Application**, pick this repository.
2. Build Pack: **Dockerfile**. Port: **3000**. Health check path: `/health`.
3. Set your domain and deploy.

Run a **single instance**: rooms are kept in memory, and a restart ends games in progress.

## Layout

```
server.js         rooms, seats, live updates, routing
lib.js            shuffle / rotating deck helpers
games/codes.js    Musical Codes rules
games/intro.js    Name That Intro rules
games/truths.js   Two Truths & a Track rules
data/words.js     card pool for Musical Codes
data/tracks.js    Spotify tracks (Name That Intro, Two Truths & a Track)
data/truths.js    rounds for Two Truths & a Track, with sources
public/           landing page and one page per game
```

A new game is a module in `games/` exporting `{ page, create, view, act }`, plus a page in `public/`.

## Notes on Name That Intro

- Audio plays through Spotify's embedded player ([iFrame API](https://developer.spotify.com/documentation/embeds/references/iframe-api)),
  with the title and cover hidden until the answer is revealed. Players who are
  not logged in to Spotify in that browser hear a 30-second preview; logged-in
  players hear the full track.
- Each player presses **Ready** first; that click lets the browser start audio.
  If a browser still blocks it, the player's ▶ button stays visible.
- Songs are dealt from a shuffled deck, so a game doesn't repeat songs and the
  next game starts with ones you haven't heard yet.
- To change the songs, edit `data/tracks.js` (the `id` is the part after
  `open.spotify.com/track/`).

## Notes on Two Truths & a Track

- Each round in `data/truths.js` is tied to a track in `data/tracks.js` by
  `trackId` and has three true statements (each with the `source` it was checked
  against) and one false one, plus an `explanation` of the truth shown at the
  reveal. A round shows two of the true statements, picked at random, and the lie.
- The true/false flags and sources are only sent to players at the reveal. Until
  then each player sees their own pick (not whether it was right) and only that
  the other player has answered.
- Scoring mirrors Name That Intro: up to 1000 points for a fast right answer
  (minimum 100), +100 for the quickest right answer, 25 seconds per round.
- The round's song is cued under a mask while you guess and plays at the reveal.
- Rounds are dealt from a shuffled deck, so Play again brings new ones.
- When adding a round, only use facts you have checked in a reliable source, and
  make sure the false statement is definitely false.
