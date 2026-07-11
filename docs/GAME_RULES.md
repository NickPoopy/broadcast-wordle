# Game rules

## Objective

Guess the hidden **five-letter broadcast term** in six tries.

## Scoring

After each submitted guess, each tile is coloured:

| Tile     | Meaning                                 |
| -------- | --------------------------------------- |
| 🟩 Green | Correct letter in the correct position. |
| 🟨 Amber | Correct letter, wrong position.         |
| ⬛ Grey  | Letter is not in the word.              |

Repeated letters are scored fairly: if the answer contains a letter once but you
guess it twice, only one of your copies is highlighted.

## Valid guesses

A guess must be a real broadcast term of the correct length from the currently
enabled categories. (A future release will also accept common English words as
guesses — see the roadmap.)

## Modes

| Mode          | Solution source                  | Stats? | Streak? |
| ------------- | -------------------------------- | ------ | ------- |
| **Daily**     | Same word for everyone, per date | Yes    | Yes     |
| **Unlimited** | Random, from your categories     | Yes    | No      |
| **Random**    | Random, from _all_ categories    | Yes    | No      |
| **Practice**  | Random, from your categories     | No     | No      |

The Daily puzzle is deterministic — everyone worldwide gets the same word on a
given calendar day, and your in-progress game survives a refresh.

## Difficulty & accessibility

- **Hard mode** — any hint you have revealed must be used in later guesses
  (greens stay put, ambers must reappear).
- **Colourblind mode** — blue/orange (Okabe–Ito) palette instead of green/amber.
- **High-contrast mode** — maximised legibility for gallery monitors.
- **Reduce motion** — disables tile flip/shake animations.

## Statistics

Games played, win %, current streak, best streak and a guess-distribution
histogram are stored locally in your browser. Nothing is sent anywhere.

## Sharing

After a game you can copy a spoiler-free emoji grid (no letters) to share your
result.
