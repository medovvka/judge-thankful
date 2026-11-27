import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const text = `You stayed with the words I nearly crossed out.

I moved the wooden chair into the sun for you.
A little dust had gathered in the corners.
I wiped it away with my sleeve.
A stripe of sun lay across the wooden seat.

The light has moved on.
The seat is still warm.
`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, text, { encoding: "utf8", mode: 0o644 });
chmodSync(outDir, 0o755);
chmodSync(outFile, 0o644);
