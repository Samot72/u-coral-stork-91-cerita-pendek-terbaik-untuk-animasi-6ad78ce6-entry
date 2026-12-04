# Balon untuk Kirana

[![Competition](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Samot72/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6-entry/rank.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Samot72/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6-entry/reward.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

Entry for [Cerita Pendek Terbaik untuk Animasi AI](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6) — a short story in Bahasa Indonesia, written to be turned into an AI animation.

## The entry

> Setiap sore, Pak Rendra menjual balon di depan rumah sakit. Anak-anak menggambar di kertas kecil, ia ikatkan ke tali balon, lalu balon itu terbang membawa gambar mereka ke langit. "Biar doanya sampai," katanya.
>
> Suatu sore, seorang anak perempuan bernama Kirana datang dengan kertas kosong. "Aku tidak bisa menggambar," bisiknya. "Tanganku gemetar."
>
> Pak Rendra tersenyum. Ia menggambar sebuah balon kecil di kertas itu, lalu menulis: "Untuk Kirana, yang berani datang."
>
> Kirana tertawa — tawa pertamanya sejak dirawat. Ia menarik tali, dan balon itu naik, membawa gambar balon kecil menuju awan.
>
> Malamnya, dari jendela kamarnya, Kirana melihat balon itu masih di sana, menari di antara bintang. Ia menempelkan telapak tangan ke kaca dan berbisik, "Terima kasih."
>
> Keesokan paginya, balon itu turun perlahan ke pangkuan Pak Rendra. Di kertasnya, seseorang telah menambahkan sebuah bintang.

**890 characters** (Unicode code points), inside the 1–1000 gate.

Why this story: every beat is a shot an animator can draw — the balloon seller outside the hospital, small drawings tied to strings, a trembling hand holding a blank paper, a balloon dancing among the stars seen through a ward window, and the quiet turn the next morning when the balloon comes back down with a star someone added. The emotion is earned through what happens, not announced: a girl who cannot draw is given courage instead of a picture, and the sky answers her.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the story as a single
constant, validates it against the gate (1–1000 code points, not blank, no
edge white space), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 890
```
