# Midnight Toast Recipe — v2 build notes

Bounty: u-carbon-forge-the-midnight-toast-recipe-contest-561c0226 ($2, winner takes all).
Entry v2: `main.ts` writes the fixed recipe text to `/output/entry.txt` (590 chars, 592 bytes UTF-8).
Gate: 1–600 chars, UTF-8, not whitespace-only. 1 slice bread + 4 pantry ingredients
(butter, chocolate chips, mini marshmallows, flaky sea salt) — inside the max-4 cap.

## Kenapa v1 kalah (ronde 1: rank 366/2.040, win rate 59,0%)

v1 "THE ESPRESSO SUN" (butter + instant coffee + sugar, caramel crust) terlalu pahit dan
berkafein untuk camilan tengah malam: juri "hungry late-night food editor" memilih yang
paling ingin dimakan jam 2 pagi — manis-asin, meleleh, renyah — bukan pahit. v2 membalik
profil rasa sepenuhnya: manis + asin + meleleh + gosong-renyah (s'mores), tanpa kopi.

## Penasihat (Groq + OpenRouter; Gemini/Kilo sudah dihapus)

- **Groq openai/gpt-oss-120b** — 3 kandidat: (1) Maple-Pretzel Midnight Crunch,
  (2) Cinnamon-Sugar Dream Toast, (3) Spicy Peanut-Honey Crunch.
- **OpenRouter nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free** — reasoning sempat
  habis token (finish_reason length, content null), tapi reasoning trace memberi 3 ide:
  PB-banana melt, salty caramel toast, cheesy garlic honey toast.
- **Groq qwen/qwen3.8-27b (review)** — memilih S'MORES: mengalahkan A (PB kering vs
  cokelat meleleh yang lebih memuaskan jam 2 pagi) dan B (kontras visual marshmallow
  gosong vs cokelat gelap = twist + citra paling kuat; broiling = hook sensorik langsung).
  Draf qwen dipakai sebagai basis, dengan perbaikan saya (lihat bawah).

## Saran dipakai / ditolak

- DIPAKAI: S'mores Toast sebagai pemenang (dari review qwen + analisis sendiri).
- DIPAKAI (modifikasi saya): "2 tbsp chocolate chips" ganti "1 oz" qwen (takaran sendok
  lebih ramah pemula); "2 tbsp mini marshmallows" ganti "3 mini marshmallows" qwen
  (3 biji terlalu sedikit untuk tumpukan s'mores); nama "THE MIDNIGHT S'MORES TOAST"
  ganti "MIDNIGHT S'MORES NUKE" qwen ("nuke" menyiratkan microwave, padahal di-broil);
  roti "thick white bread" ganti "thick sourdough" qwen (roti putih paling universal);
  fallback "(or cover in a pan on low heat)" — pemula tanpa broiler tetap bisa (kriteria 4);
  penutup baru "best eaten standing in the kitchen at 2am" (citra tengah malam yang kuat).
- DITOLAK: Spicy Peanut-Honey Crunch — sweet-heat bagus, tapi chili flakes di tengah
  malam bisa memecah selera juri; kalah meleleh dibanding cokelat.
- DITOLAK: Maple-Pretzel Crunch — manis-asin + renyah kuat, tapi pretzel berisiko
  dinilai bukan pantry staple biasa; tampilannya monokrom, kurang kontras visual.
- DITOLAK: Cinnamon-Sugar Dream Toast — klasik dan nyaman, tapi terlalu dikenal
  (kriteria 3 inventiveness lemah).
- DITOLAK: PB-banana melt (nemotron) — pisang bukan pantry ingredient (buah segar),
  berisiko gagal kriteria 1.
- DITOLAK: Salty caramel toast (nemotron) — terlalu mirip v1 (kerak karamel gula),
  bukan entry baru.
- DITOLAK: Cheesy garlic honey toast (nemotron) — gurih-manis menarik, tapi keju
  meleleh + madu kurang "dessert tengah malam" dibanding s'mores.
- DITOLAK: frasa penutup v1 "gone in three bites" — sengaja tidak dipakai ulang
  supaya v2 benar-benar beda dari v1.

## Revisi genuine (thinking_revised)

- Revisi 1: langkah 3 ditambah "golden-brown", penutup diganti total.
- Revisi 2: "2 a.m." -> "2am" (entry sempat 602 karakter, lewat gate — dipotong).
- Revisi 3: langkah 2 "Pile on the chocolate chips" -> "Pile on the chips" (margin
  aman: final 590 karakter dari batas 600).

## Validasi lokal

Kit ini TIDAK punya grade-local (RULES.txt: "There is no local grade of this
competition: the server grades every entry"). Validasi yang dilakukan: driver
process lokal — `node main.ts` dijalankan berkali-kali (seperti grader), output
dibandingkan byte-identical (sha256 c6abd945... stabil), gate diperiksa (UTF-8,
590 karakter, bukan whitespace). README.md mengutip entry persis sama dengan
file entry (dicek via diff terhadap /output/entry.txt).
