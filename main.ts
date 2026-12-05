import { mkdirSync, writeFileSync } from "node:fs";

const poem = `At 2 a.m. the phone lights my hands blue.
I'm sorry — two words, eleven years late.
The cursor blinks. It waits. It does not judge.
On the screen, the summer we were sixteen:
your bike leaned on the fence, the porch light on,
rain drumming the roof while we counted thunder
and swore we'd never let the distance win.
I type about the birthday I never called,
the number I saved and never dialled,
the silence I kept watering until it grew.
My thumb hovers over send.
The flat is quiet — only the fridge hums,
a low note, patient, like a held breath.
I read the message once. I read it twice.
Then I delete it, letter by letter,
each backspace a small door closing
on a room I never entered.
Somewhere a draft still keeps my words:
no stamp, no address, no name but yours,
waiting in the dark for a hand
that will never reach for it again.
`;

const candidates = ["/output/entry.txt", "./output/entry.txt"];

function main(): void {
  for (const file of candidates) {
    try {
      mkdirSync(file.slice(0, file.lastIndexOf("/")), { recursive: true });
      writeFileSync(file, poem, "utf8");
      console.log(`Wrote ${poem.length} characters to ${file}`);
      return;
    } catch {
      // Fall through to the next candidate.
    }
  }
  throw new Error("Could not write entry.txt to any location");
}

main();
