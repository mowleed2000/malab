import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const raw = "/tmp/malab-photos/raw";
const outDir = fileURLToPath(new URL("../src/assets/photos/", import.meta.url));

await mkdir(outDir, { recursive: true });

const warm = [
  [1.42, 0.14, 0.0],
  [0.06, 1.1, 0.0],
  [0.0, 0.1, 0.48],
];

const gentle = [
  [1.06, 0.02, 0.0],
  [0.0, 1.02, 0.0],
  [0.0, 0.02, 0.96],
];

async function save(name, file, { extract, matrix = gentle, brightness = 1.03, saturation = 0.94 } = {}) {
  let img = sharp(`${raw}/${file}`).rotate();
  if (extract) img = img.extract(extract);
  await img
    .recomb(matrix)
    .modulate({ brightness, saturation })
    .sharpen({ sigma: 0.5 })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${outDir}/${name}`);
  const meta = await sharp(`${outDir}/${name}`).metadata();
  console.log(name, meta.width, meta.height);
}

await save("hero.jpg", "store-11.webp", {
  extract: { left: 20, top: 480, width: 860, height: 1080 },
  matrix: gentle,
  brightness: 1.05,
});

await save("lamb.jpg", "store-17.webp", { matrix: warm, brightness: 1.14, saturation: 0.86 });

await save("fish.jpg", "store-10.webp", { matrix: gentle });

await save("salad.jpg", "store-14.webp", {
  extract: { left: 0, top: 180, width: 1200, height: 1420 },
});

await save("shaah.jpg", "store-8.webp", {
  extract: { left: 0, top: 380, width: 1080, height: 1220 },
});

await save("interior.jpg", "store-5.webp", {
  matrix: warm,
  brightness: 1.16,
  saturation: 0.8,
});

await save("feast.jpg", "store-22.webp", {
  extract: { left: 160, top: 150, width: 1180, height: 540 },
  matrix: warm,
  brightness: 1.12,
  saturation: 0.86,
});

await save("dessert.jpg", "store-9.webp", {
  extract: { left: 80, top: 180, width: 1040, height: 1300 },
  brightness: 1.08,
});

await save("table.jpg", "staycation.jpg", { matrix: gentle, brightness: 1.02 });

await save("soup.jpg", "store-13.webp", { matrix: gentle });

await save("shake.jpg", "store-16.webp", { matrix: gentle });

await save("spread.jpg", "store-0.webp", {
  extract: { left: 0, top: 0, width: 800, height: 620 },
  brightness: 1.05,
});
