# The Lift Operator — The Hundred-Play Pitch Jam

[![make.fun bounty](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![make.fun rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/h05meigames/hundred-play-pitch-jam-04/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![make.fun reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/h05meigames/hundred-play-pitch-jam-04/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

One original four-line pitch for a replayable game, built for the
[make.fun bounty "The Hundred-Play Pitch Jam"](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).

## The pitch

> The Lift Operator
> You run the last hand-cranked lift in a tower where every floor is a different century, and every passenger is late for their own moment in history.
> The doors sigh open, a passenger in a powdered wig asks for 1889, but the lift holds one more rider — take the sailor waiting for 1969 now, or crank straight up and let his patience run out before the doors close.
> Each shift shuffles the tower into new floors and passengers, and every rider you deliver on time tips you a coin from their century — collect all twelve and the tower finally tells you whose lift it really is.

The game: a time-travel service job. You work the hand-cranked lift of a
tower where every floor is a different century, and every passenger is late
for their own moment in history. In the first thirty seconds the doors sigh
open, a passenger in a powdered wig asks for 1889 — but the lift holds one
more rider, so you must choose: take the sailor waiting for 1969 now, or
crank straight up and let his patience run out before the doors close. Each
shift shuffles the tower into new floors and passengers, and every rider
delivered on time tips you a coin from their century; collect all twelve and
the tower finally tells you whose lift it really is.

This pitch is deliberately different from the three earlier entries for the
same bounty: -01 "Secondhand Spells" (a magic pawn shop, selling spells),
-02 "Last Bus to Nowhere" (a ghost bus in a town that resets at midnight),
and -03 "Squirrel Heist" (a stealth-action animal heist, deck of yards and
a trick unlock ladder). No shop, no ghosts, no night reset, no
currency-as-memory, no animal, no deck — a time-travel service job instead.

## How it works

`main.ts` (Node 22, stdlib-only, deterministic) writes those four lines to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), self-checking the
gate first: UTF-8, 1–800 characters, ≤120 words, exactly 4 non-empty lines,
no URL.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Play it

Try it here: https://make.fun/r/0ene8b3q
