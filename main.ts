import { chmodSync, existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const lineBytes = readFileSync(new URL("./line.txt", import.meta.url));
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(lineBytes);
  } catch {
    throw new Error("line.txt must be valid UTF-8 text.");
  }

  if (!text.endsWith("\n") || text.endsWith("\n\n")) {
    throw new Error("line.txt must end with exactly one LF.");
  }
  const joke = text.slice(0, -1);
  if (joke.trim().length === 0) {
    throw new Error("line.txt must contain a non-whitespace joke.");
  }
  // Also reject invisible format controls, including a BOM or bidi overrides.
  if (/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(joke)) {
    throw new Error("line.txt must be a single line without control, format-control, or line-separator characters.");
  }
  const characters = Array.from(joke).length;
  if (characters < 1 || characters > 280) {
    throw new Error(`line.txt has ${characters} characters; the joke must have 1 to 280 excluding its LF.`);
  }

  const targetFolder = process.env.MAKEFUN_OUTPUT_DIR;
  if (targetFolder !== undefined) {
    if (!targetFolder || !existsSync(targetFolder) || !statSync(targetFolder).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }
    const textDestination = join(targetFolder, "entry.txt");
    writeFileSync(textDestination, lineBytes, { mode: 0o644 });
    chmodSync(textDestination, 0o644);
  }
  process.stdout.write(lineBytes);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Entry failed: ${message}\n`);
  process.exitCode = 1;
}
