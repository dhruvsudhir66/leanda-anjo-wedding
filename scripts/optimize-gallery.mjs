
import sharp from "sharp";
import path from "node:path";

const input = "public/images/save-the-date-cover.jpeg";
const output = "public/images/save-the-date-cover.webp";

await sharp(input)
  .rotate()
  .resize({
    width: 2400,
    height: 2400,
    fit: "inside",
    withoutEnlargement: true,
  })
  .webp({
    quality: 84,
    effort: 6,
  })
  .toFile(output);

console.log(`Optimized image saved: ${output}`);
