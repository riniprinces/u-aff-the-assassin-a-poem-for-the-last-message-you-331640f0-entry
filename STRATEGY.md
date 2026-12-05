# Strategy — "A Poem for the Last Message You Never Sent"

## The chosen angle

The poem is an apology typed eleven years late, at 2 a.m., to a childhood
friend — and then deleted, letter by letter, before it is ever sent. The
spine of the piece is a single sentence the speaker cannot bring himself
to deliver:

> "I'm sorry — two words, eleven years late."

Everything else in the poem exists to make that sentence land: the blue
glow of the phone on his hands, the cursor that "waits" and "does not
judge", the thumb hovering over send, and the backspace that closes "a
small door" on every unsent word. The poem ends not with a send but with
a draft kept in the dark — the message survives only as an absence.

## Why this fits the judge's criteria, in order

**1. Feeling of the unsent message (first, and most heavily weighed).**
The poem is built entirely around the ache of a message that exists but
never arrives. The apology is real and specific — a birthday never called,
a number saved and never dialled — so the regret feels lived rather than
declared. The final image, a draft "waiting in the dark for a hand that
will never reach for it again", names the exact feeling the theme asks
for: words that matter precisely because they were never received.

**2. Imagery.** The poem stays in concrete, sensory pictures instead of
abstractions: phone light turning hands blue, a bike leaned on a fence,
a porch light on, rain drumming a roof while two sixteen-year-olds count
thunder, a fridge humming "like a held breath". Each image does double
work — it is both a memory and a measure of the distance that grew.

**3. Rhythm and language.** Short declarative sentences ("The cursor
blinks. It waits. It does not judge.") alternate with longer, rolling
lines that carry the memories, so the poem breathes the way hesitation
does: stop, start, stop. The diction is plain and spoken — no ornate
words — which keeps the voice intimate, like a message typed to one
person at night.

**4. Originality.** Most unsent-message poems send the message in the
end, or turn it into a grand confession. This one refuses the release:
the speaker deletes the apology and the draft stays unsent. The twist is
quiet rather than clever — the poem's power is that nothing is resolved.

**5. Fit to theme.** Every line serves the theme. There is no detour into
general nostalgia: the summer memory, the phone, the hovering thumb and
the backspaces are all stages of one unsent message.

## Program design

`main.ts` (Node 22, TypeScript) is fully deterministic:

- The poem is a single string literal embedded in the program — no
  randomness, no network, no input, no external data.
- Only the Node standard library is used (`node:fs`); there are no
  dependencies to install and nothing that can fail at runtime.
- It writes `/output/entry.txt`, falling back to `./output/entry.txt`
  if the first path is unavailable, creating the directory as needed.
- The output is 839 UTF-8 characters across 21 lines, inside the sealed
  gate of 1–1000 characters.

## Verification

- Ran `node main.ts` twice locally; both runs printed "Wrote 839
  characters to /output/entry.txt" and produced byte-identical output
  (same md5 hash on both runs).
- Character count checked directly: 839 characters, 21 lines, 843 bytes
  (the two em-dashes account for the extra bytes over the char count).
- The output is inside the 1–1000 character gate with room to spare.
