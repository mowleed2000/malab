import sharp from "sharp";
import { fileURLToPath } from "node:url";

const input = fileURLToPath(new URL("../src/assets/photos/hero-bariis.jpg", import.meta.url));
const output = fileURLToPath(new URL("../public/og.jpg", import.meta.url));

await sharp(input).resize(1200, 630, { fit: "cover", position: "centre" }).jpeg({ quality: 78, mozjpeg: true }).toFile(output);

console.log("Wrote", output);
