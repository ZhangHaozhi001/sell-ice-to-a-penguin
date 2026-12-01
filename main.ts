// Sell Ice to a Penguin in One Line — entry program.
//
// Writes the one-line pitch to /output/entry.txt, exactly as written,
// with no trailing newline. The line is 156 characters, inside the
// 1–199 gate: UTF-8 text, a single line selling ice to a penguin.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "This isn't ice, it's a penthouse with a throne built in — sit on it once, and the whole colony will start calling you sir and asking for the Wi-Fi password.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
