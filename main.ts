// Cerita Pendek Terbaik untuk Animasi AI — entry program (dependency-free, Node 22).
//
// Writes one original Indonesian short story, "Balon untuk Kirana", to
// entry.txt in the harness output directory ($MAKEFUN_OUTPUT_DIR, default
// /output), then re-reads the file to prove the bytes survived the round
// trip. The story is validated against the competition gate first: UTF-8
// text, 1-1000 Unicode code points, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Setiap sore, Pak Rendra menjual balon di depan rumah sakit. Anak-anak menggambar di kertas kecil, ia ikatkan ke tali balon, lalu balon itu terbang membawa gambar mereka ke langit. "Biar doanya sampai," katanya.

Suatu sore, seorang anak perempuan bernama Kirana datang dengan kertas kosong. "Aku tidak bisa menggambar," bisiknya. "Tanganku gemetar."

Pak Rendra tersenyum. Ia menggambar sebuah balon kecil di kertas itu, lalu menulis: "Untuk Kirana, yang berani datang."

Kirana tertawa — tawa pertamanya sejak dirawat. Ia menarik tali, dan balon itu naik, membawa gambar balon kecil menuju awan.

Malamnya, dari jendela kamarnya, Kirana melihat balon itu masih di sana, menari di antara bintang. Ia menempelkan telapak tangan ke kaca dan berbisik, "Terima kasih."

Keesokan paginya, balon itu turun perlahan ke pangkuan Pak Rendra. Di kertasnya, seseorang telah menambahkan sebuah bintang.`;

function validate(story: string): void {
  const chars = [...story];
  if (chars.length < 1 || chars.length > 1000) {
    throw new Error(`entry is ${chars.length} characters, gate is 1-1000`);
  }
  if (story.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (story !== story.trim()) {
    throw new Error("entry must not start or end with white space");
  }
  // A complete short story, not a fragment: at least three paragraphs
  // (setup, turn, landing) separated by blank lines.
  const paragraphs = story.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  if (paragraphs.length < 3) {
    throw new Error(
      `entry has ${paragraphs.length} paragraphs, a complete story needs at least 3`,
    );
  }
}

validate(STORY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, STORY, "utf8");

const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== STORY) {
  throw new Error("round-trip mismatch: bytes did not survive");
}
console.log(`wrote ${outPath} (${[...STORY].length} characters)`);
console.log(STORY);
