// Makes the web logo files and the icon set from the originals in /brand.
// Run by hand after the logo changes: node scripts/make-images.mjs
import fs from "node:fs";
import sharp from "sharp";

const logo = "brand/aspireedge-logo-original.png";
const icon = "brand/aspireedge-icon-original.png";
fs.mkdirSync("public/images", { recursive: true });
fs.mkdirSync("public/icons", { recursive: true });

for (const width of [160, 320, 640]) {
  const name = `public/images/aspireedge-logo${width === 640 ? "" : `-${width}`}`;
  await sharp(logo).resize(width).webp({ quality: 74, alphaQuality: 85, effort: 6 }).toFile(`${name}.webp`);
}
await sharp(logo).png({ palette: true, quality: 95 }).toFile("public/images/aspireedge-logo.png");

/** The "A" mark on a white square. */
const square = (size, scale = 0.86) => {
  const inner = Math.round(size * scale);
  const pad = Math.floor((size - inner) / 2);
  return sharp(icon)
    .flatten({ background: "#ffffff" })
    .resize(inner, inner, { fit: "contain", background: "#ffffff" })
    .extend({ top: pad, left: pad, bottom: size - inner - pad, right: size - inner - pad, background: "#ffffff" })
    .png({ palette: true, quality: 95 });
};
await square(512).toFile("public/icons/aspireedge-icon-512.png");
await square(192).toFile("public/icons/aspireedge-icon-192.png");
await square(512, 0.62).toFile("public/icons/aspireedge-icon-maskable-512.png");
await square(180).toFile("public/icons/apple-touch-icon.png");
await sharp(icon).resize(32, 32).png().toFile("public/icons/favicon-32.png");

// favicon.ico: an ICO container holding one 32px PNG
const png = fs.readFileSync("public/icons/favicon-32.png");
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6);
head.writeUInt8(32, 7);
head.writeUInt16LE(1, 10);
head.writeUInt16LE(32, 12);
head.writeUInt32LE(png.length, 14);
head.writeUInt32LE(22, 18);
fs.writeFileSync("public/favicon.ico", Buffer.concat([head, png]));
console.log("Images written to public/images and public/icons");
