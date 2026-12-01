# MASTER ASSET MANIFEST: 2018 HAWAII FALSE MISSILE ALERT

## 1. FINAL YOUTUBE CHAPTERS (EXACT SRT TIMESTAMPS)
Tempel langsung ke bagian Timestamps/Chapters pada Deskripsi YouTube Tahap 3:

00:00 One Click, 1.4 Million Phones
00:34 How Wireless Emergency Alerts Work
02:02 The Unannounced Shift-Change Drill
03:23 Two Identical Links and Muscle Memory
05:43 Why the False Alarm Lasted 38 Minutes
08:03 The Viral Dropdown Myth vs. the Real Screen
09:09 The Two-Person Rule and Invisible Fixes

---

## 2. VIDEO TECHNICAL SPEC & PROJECT STRUCTURE
- **Title / Topic:** 2018 Hawaii False Missile Alert (Human-System Friction & UI Micro-Failure)
- **Resolution:** `1920x1080` (16:9 Full HD)
- **Frame Rate:** `30 fps`
- **SRT Audio End:** `00:10:30.995` (`18,930` frames)
- **Target Composition Duration:** `18,960` frames (`00:10:32.000`, termasuk 30 frame / 1 detik *outro fade-out*)
- **Batch Breakdown Plan (Tahap 4B):**
  - `Batch 1`: `00:00:00.000` -> `00:02:02.351` (Frames `0` -> `3671`, ~2m 02s)
  - `Batch 2`: `00:02:02.785` -> `00:04:08.809` (Frames `3671` -> `7465`, ~2m 06s)
  - `Batch 3`: `00:04:09.279` -> `00:06:17.216` (Frames `7465` -> `11317`, ~2m 08s)
  - `Batch 4`: `00:06:17.549` -> `00:08:20.914` (Frames `11317` -> `15028`, ~2m 04s)
  - `Batch 5`: `00:08:21.379` -> `00:10:32.000` (Frames `15028` -> `18960`, ~2m 11s)
- **Folder Structure:**
  - `docs/manifest.md` (file ini)
  - `docs/voiceover.srt` (salinan `2018_hawaii_nuclear_alarm.srt`)
  - `docs/batch_1_storyboard.md` s.d. `docs/batch_5_storyboard.md`
  - `public/audio/voiceover.mp3`
  - `public/assets/character/stickman_reference.svg`
  - `public/assets/PHOTO_01.jpg` s.d. `PHOTO_10.jpg` + `paper_fiber_texture.jpg`
  - `public/sfx/*.mp3`
  - `src/components/core/` (`CorkboardWorld.tsx`, `EvidenceCard.tsx`, `RedString.tsx`, `Stickman.tsx`)
  - `src/components/ui-docs/` (`UI_01.tsx` s.d. `UI_07.tsx`, `DOC_01.tsx` s.d. `DOC_02.tsx`)
  - `src/components/vectors/` (`VEC_01.tsx` s.d. `VEC_07.tsx`)
  - `src/scenes/` (`Batch1.tsx` s.d. `Batch5.tsx`)

---

## 3. BOARD LAYOUT MAP (6000x4000px DARK CORKBOARD CANVAS)
Kanvas virtual `6000x4000px` bertekstur gelap (`#141210` slate-cork dengan radial warm desk lamp spotlight & dark vignette).

| Zona | Nama Zona | Koordinat Pusat `(X, Y)` | Default Zoom | Peran Naratif & Aset Utama |
| :--- | :--- | :--- | :--- | :--- |
| **Zona 1** | **The 8:07 AM Trigger (Hook)** | `(1100, 950)` | `1.10` | Pembuka: `UI_01` (2 tautan identik), `UI_03` (HP alert 8:07), `VEC_04` preview panik 1,4 juta warga. |
| **Zona 2** | **WEA & Diamond Head Bunker** | `(2950, 850)` | `1.00` | Mekanika normal WEA (`VEC_01`, `PHOTO_04`), sirene Perang Dingin (`PHOTO_02`), bunker Diamond Head (`PHOTO_01`, `PHOTO_03`), ilusi kunci ganda (`VEC_02`). |
| **Zona 3** | **The 8:05 AM Shift-Change Fracture** | `(4800, 1100)` | `1.05` | Panggilan simulasi PACOM (`PHOTO_05`), skrip kontradiktif (`DOC_01`), analogi kokpit (`PHOTO_06`), filter kognitif (`VEC_03`). |
| **Zona 4** | **The Interface Trap & Panic Wave** | `(4650, 2750)` | `1.00` | Halaman tautan (`UI_01`), pop-up konfirmasi otot refleks (`UI_02`), letupan HP (`UI_03`), peta gelombang kepanikan (`VEC_04`), terowongan & saluran air (`PHOTO_07`, `PHOTO_08`). |
| **Zona 5** | **The 38-Minute One-Way Workflow** | `(2750, 2900)` | `0.95` | Cek PACOM 8:10, dasbor satu arah tanpa tombol batal (`UI_04`), analogi hidran banjir (`VEC_05`), postingan medsos 8:20 (`UI_05`), timeline 38 menit (`VEC_06`), koreksi 8:45 (`UI_03` varian false alarm). |
| **Zona 6** | **Viral Dropdown Myth & FCC Audit** | `(1050, 2650)` | `1.05` | Konferensi pers (`PHOTO_09`), mitos dropdown viral berstempel (`UI_06`), laporan resmi FCC April 2018 (`DOC_02`), efek 5 domino (`VEC_07`). |
| **Zona 7** | **The Invisible Patch & Resolution** | `(2950, 1900)` | `0.90` | Pusat papan (kamera mundur merangkum benang merah): aturan 2 orang (`PHOTO_10`), antarmuka baru terpisah (`UI_07`), transformasi sirkuit pengaman (`VEC_07`), refleksi akhir. |

**Alur Benang Merah Utama (`RedString`):**
`Zona 1 (1100,950)` -> `Zona 2 (2950,850)` -> `Zona 3 (4800,1100)` -> `Zona 4 (4650,2750)` -> `Zona 5 (2750,2900)` -> `Zona 6 (1050,2650)` -> memusat ke `Zona 7 (2950,1900)` saat kamera *pull-out* di penutup.

---

## 4. PUBLIC DOMAIN & FREE STOCK PHOTO MANIFEST (`PHOTO_01` - `PHOTO_10` + `paper_fiber_texture.jpg`)
**Aturan Mutlak:** Nol gambar AI realistis. Ambil foto jernih dari arsip publik/free stock, lalu biarkan Remotion menerapkan *CSS Grading* agar seluruh foto menyatu dalam estetika Dark Corkboard Noir.

| ID | Nama File (`public/assets/...`) | Objek & Peran Adegan | Sumber Rekomendasi (Portal & Kata Kunci Pencarian Presisi) | Target Lisensi | Resep CSS Grading Remotion (`photoFilter`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TEX_PAPER** | `paper_fiber_texture.jpg` | Tekstur serat kertas fisik untuk melapisi semua komponen `DOC_XX` via `mix-blend-mode: multiply`. | **Pexels / Unsplash:** `"off white recycled paper texture grain"` atau **Wikimedia Commons:** `"Paper texture"` | Pexels / Unsplash / CC0 | `contrast(1.05) brightness(0.96)` (opacity overlay `0.35`–`0.45`) |
| **PHOTO_01** | `PHOTO_01.jpg` | Kawah Diamond Head, Honolulu (lokasi bunker bawah tanah HI-EMA). | **Wikimedia Commons** (`commons.wikimedia.org`): cari `"Diamond Head aerial Honolulu"` atau `"Diamond Head crater USGS"` | Public Domain (USGS/US Gov) / CC-BY | `contrast(1.22) saturate(0.45) brightness(0.84) sepia(0.18)` |
| **PHOTO_02** | `PHOTO_02.jpg` | Tiang sirene peringatan nuklir/pertahanan sipil luar ruangan Hawaii. | **Wikimedia Commons:** cari `"Hawaii civil defense siren"` atau `"Outdoor warning siren Oahu"` | Public Domain / CC-BY-SA | `contrast(1.25) saturate(0.35) brightness(0.82) hue-rotate(-5deg)` |
| **PHOTO_03** | `PHOTO_03.jpg` | Ruang kendali operasi darurat (EOC) / meja monitor petugas jaga. | **DVIDS** (`dvidshub.net`) atau **FEMA Photo Library** (`fema.gov`): cari `"Hawaii Emergency Management Agency EOC"` atau `"FEMA watch center monitors"` | Public Domain (US Military / Federal) | `contrast(1.18) saturate(0.42) brightness(0.80) sepia(0.12)` |
| **PHOTO_04** | `PHOTO_04.jpg` | Menara pemancar seluler (dipadukan dengan gelombang radio vektor `VEC_01`). | **Pexels / Unsplash:** `"cell phone tower silhouette sky"` | Pexels / Unsplash License | `contrast(1.28) saturate(0.30) brightness(0.78)` |
| **PHOTO_05** | `PHOTO_05.jpg` | Gagang telepon meja kantor/darurat (panggilan simulasi PACOM pukul 08:05). | **Pexels / Unsplash:** `"office desk landline telephone handset closeup"` | Pexels / Unsplash License | `contrast(1.20) saturate(0.38) brightness(0.82) sepia(0.20)` |
| **PHOTO_06** | `PHOTO_06.jpg` | Panel instrumen kokpit pesawat (analogi instruktur penerbangan & mesin terbakar). | **Pexels / Unsplash:** `"aircraft cockpit instrument panel dark"` | Pexels / Unsplash License | `contrast(1.22) saturate(0.45) brightness(0.80)` |
| **PHOTO_07** | `PHOTO_07.jpg` | Terowongan jalan raya Hawaii / lalu lintas terowongan (warga meninggalkan mobil). | **Wikimedia Commons:** cari `"Interstate H-3 Harano Tunnel Hawaii"` atau **Pexels:** `"highway tunnel cars traffic"` | Public Domain / CC-BY / Pexels | `contrast(1.24) saturate(0.36) brightness(0.78) sepia(0.15)` |
| **PHOTO_08** | `PHOTO_08.jpg` | Saluran pembuangan air beton di pinggir jalan (orang tua menurunkan anak berlindung). | **Pexels / Unsplash:** `"concrete storm drain grate street"` | Pexels / Unsplash License | `contrast(1.26) saturate(0.28) brightness(0.76) sepia(0.18)` |
| **PHOTO_09** | `PHOTO_09.jpg` | Kamera berita & mikrofon konferensi pers (pejabat membagikan gambar dropdown ke media). | **Pexels / Unsplash:** `"press conference microphones news camera"` | Pexels / Unsplash License | `contrast(1.20) saturate(0.40) brightness(0.82) sepia(0.10)` |
| **PHOTO_10** | `PHOTO_10.jpg` | Dua operator/petugas meninjau layar komputer bersama (aturan verifikasi 2 orang). | **DVIDS** (`dvidshub.net`) atau **FEMA Photo Library:** cari `"two officers reviewing computer monitor operations center"` | Public Domain (US Gov) | `contrast(1.16) saturate(0.48) brightness(0.84) sepia(0.10)` |

### YouTube Attribution Template (Tempel di Deskripsi Jika Ada Foto CC-BY / CC-BY-SA)
```text
Image Credits (CC/Public Domain):
- Diamond Head Crater: [Nama Fotografer] via Wikimedia Commons ([Lisensi, mis. CC BY-SA 4.0]), modified with color grading.
- Hawaii Warning Siren: [Nama Fotografer] via Wikimedia Commons ([Lisensi]), modified with color grading.
- Highway Tunnel: [Nama Fotografer] via Wikimedia Commons ([Lisensi]), modified with color grading.
- Emergency Operations Center / Watch Officers: U.S. Federal / DVIDS Public Domain archive.
- Additional stock photography via Pexels/Unsplash.