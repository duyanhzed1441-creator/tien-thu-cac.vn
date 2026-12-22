import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";
const dir = join(process.cwd(), "public", "images");
const source = join(dir, "thien-khuyet-cover.jpg.b64");
const target = join(dir, "thien-khuyet-cover.jpg");
const encoded = readFileSync(source, "utf8").trim();
writeFileSync(target, Buffer.from(encoded, "base64"));
unlinkSync(source);
console.log("Decoded Thiên Khuyết cover.");
