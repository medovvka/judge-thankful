import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const text = `You read until the room went blue.

I left the lamp on in the next room,
and a slice of pear where your hand comes to rest.
The small knife lies beside it.
Under the knife is a note that took three tries
before it would keep still.
It says only that you stayed.

The pear will brown.
The light can stay on.
When you look up, the house is already quiet,
the way it is when someone set a place for you
and stepped into the other room
so you could finish.
`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, text, { encoding: "utf8", mode: 0o644 });
chmodSync(outDir, 0o755);
chmodSync(outFile, 0o644);
