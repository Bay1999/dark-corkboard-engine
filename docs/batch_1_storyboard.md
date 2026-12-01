# STORYBOARD BATCH 1: HOOK, WEA MECHANICS & DIAMOND HEAD ILLUSION
- **SRT Coverage:** `00:00:00.000` -> `00:02:02.785` (SRT Lines 1–27 + jeda transisi)
- **Global Frame Range (30fps):** `0` -> `3684` (`3684` frames total, ~2m 02.8s)
- **Entry Camera State:** `X: 1100, Y: 950, zoom: 1.15, rotate: -1.5deg` (Zona 1: The 8:07 AM Trigger)
- **Exit Camera State:** `X: 3620, Y: 1050, zoom: 1.05, rotate: 1.0deg` (Tepi kanan Zona 2, siap tarik benang ke Zona 3 di Batch 2)

---

### S01 — The 8:07 AM Single Click
- **SRT Timecode:** `00:00:00.000 -> 00:00:09.724`
- **Frame Range (30fps):** `0 -> 292` (`durationInFrames: 292`)
- **Voiceover Snippet:** "At seven minutes past eight on a Saturday morning, a single mouse click on an outdated government webpage sent an unmistakable death sentence to more than"
- **Camera Transform:** `X: 1100, Y: 950`, `zoom: 1.15 -> 1.08`, `rotate: -1.5deg -> 0deg`, `spring({ damping: 200, stiffness: 80 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_01` (`AlertPortalLinks.tsx`) tersemat di `(1020, 950)` dalam kartu tipe `screen` (animasi masuk `pin-drop` pada frame `5`). Kursor bergerak ke baris `PACOM (CDW) - STATE ONLY` dan mengklik tepat pada frame `105` ("single mouse click").
  - `UI_03` (`PhoneWeaAlert.tsx`, mode `missile`) masuk dari kanan via `slide-in` ke `(1360, 960)` pada frame `195` ("death sentence"), layar menyala merah dengan jam `8:07`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` ditarik dari pin `UI_01` `(1020, 770)` ke pin `UI_03` `(1360, 780)` via `evolvePath()` mulai frame `195` (`duration: 28f`).
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (fokus penuh pada bukti layar dan ponsel di 9 detik pertama).
- **SFX Cue:** `pin_drop.mp3` (frame `5`), `mouse_click.mp3` (frame `105`), `phone_buzz_muted.mp3` (frame `198`).

---

### S02 — 1.4 Million People, Zero Warhead
- **SRT Timecode:** `00:00:09.724 -> 00:00:19.513`
- **Frame Range (30fps):** `292 -> 585` (`durationInFrames: 293`)
- **Voiceover Snippet:** "one point four million people. There was no incoming warhead, no foreign attack, and no cyber intrusion. Instead, the entire crisis came down to two nearly"
- **Camera Transform:** `X: 1420, Y: 920`, `zoom: 1.02`, `rotate: 1.2deg`, `spring({ damping: 180, stiffness: 90 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Kartu `UI_03` tetap terlihat di sisi kiri sebagai jangkar ruang.
  - 3 label kecil bergaya pita kertas gelap (`NO WARHEAD`, `NO ATTACK`, `NO CYBER INTRUSION`) jatuh berurutan di `(1580, 1080)` lalu dicoret garis merah tipis pada frame `355`, `405`, dan `455`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_04` (`HawaiiIslandsRipple.tsx`, mode *counter preview*) muncul di `(1520, 860)`: penghitung melesat ke `1,400,000+` pada frame `295–345` disertai 2 cincin radar crimson.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: shocked_hands_up`, `expression: alarmed_wide` | Posisi: kiri bawah layar `(overlay left-bottom)`, masuk pada frame `300`, lalu beralih ke `pose: pointing_right`, `expression: serious_reflective` pada frame `470`.
- **SFX Cue:** `low_boom.mp3` (frame `292`), `paper_slide.mp3` (frame `355`).

---

### S03 — Two Nearly Identical Lines & Muscle Memory
- **SRT Timecode:** `00:00:19.513 -> 00:00:29.365`
- **Frame Range (30fps):** `585 -> 881` (`durationInFrames: 296`)
- **Voiceover Snippet:** "identical lines of plain text sitting next to each other on a monitor, a split-second reflex of muscle memory, and one glaring architectural omission inside"
- **Camera Transform:** `X: 1030, Y: 980`, `zoom: 1.48`, `rotate: -0.8deg`, `spring({ damping: 200, stiffness: 110 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Kamera *push-in* ekstrem ke `UI_01` di `(1020, 950)`: kotak sorotan crimson membungkus `PACOM (CDW) - STATE ONLY` dan `DRILL - PACOM (CDW) - STATE ONLY` secara presisi pada frame `605`.
  - `UI_02` (`GenericConfirmPopup.tsx`) muncul menimpa sebagian kanan `(1160, 1020)` pada frame `725` ("split-second reflex"), memainkan animasi *ghost click* cepat pada tombol `[ Yes ]`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - Tidak ada modul vektor baru; fokus tipografi tajam komponen native.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (kamera *macro zoom* pada teks tautan agar penonton mudah membacanya).
- **SFX Cue:** `ui_popup_ding.mp3` (frame `725`), `mouse_click.mp3` (frame `765`).

---

### S04 — No Way to Take a False Alarm Back
- **SRT Timecode:** `00:00:29.365 -> 00:00:34.224`
- **Frame Range (30fps):** `881 -> 1027` (`durationInFrames: 146`)
- **Voiceover Snippet:** "the software—nobody had ever built a way to take a false alarm back."
- **Camera Transform:** `X: 1180, Y: 1140`, `zoom: 1.05`, `rotate: 0deg`, `spring({ damping: 180, stiffness: 95 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_04` (`OneWayDashboard.tsx`, fokus kotak kosong `FALSE ALARM RETRACTION TEMPLATE — NONE CONFIGURED`) masuk via `pin-drop` di `(1240, 1180)` pada frame `895`, garis putus-putus crimson berkedip tegas.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` dari `UI_01` `(1020, 1080)` turun ke `UI_04` `(1240, 1100)` via `evolvePath()` pada frame `905` (`duration: 24f`).
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: shrugging_confused`, `expression: skeptical` | Posisi: kiri bawah, muncul pada frame `910` sampai `1025`.
- **SFX Cue:** `pin_drop.mp3` (frame `895`), `low_boom.mp3` (frame `950`).

---

### S05 — Transition to Zona 2: Standard SMS Queue
- **SRT Timecode:** `00:00:34.224 -> 00:00:47.581`
- **Frame Range (30fps):** `1027 -> 1427` (`durationInFrames: 400`)
- **Voiceover Snippet:** "To understand how one click could paralyze an entire state, you have to look at how modern emergency alerts actually reach your phone. Unlike a standard text message that travels through cellular queues and waits for an"
- **Camera Transform:** `X: 1180 -> 2680, Y: 1140 -> 820`, `zoom: 0.85 -> 1.08`, `rotate: 0deg -> -1.0deg`, `spring({ damping: 170, stiffness: 65 })` (kamera menyusuri benang merah panjang dari Zona 1 ke Zona 2).
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Papan Zona 2 terbuka dengan kartu `blueprint` berbingkai gelap untuk `VEC_01` di `(2850, 820)`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` panjang dari Zona 1 `(1360, 960)` ke Zona 2 `(2620, 820)` via `evolvePath()` sepanjang frame `1027–1120`.
  - `VEC_01` (`WeaBroadcastArchitecture.tsx`): panel kiri (`STANDARD SMS`) aktif pada frame `1220`, memperlihatkan paket pesan antre lambat satu per satu.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: pointing_right`, `expression: focused_analytical` | Posisi: kiri bawah, hadir pada frame `1130–1427`.
- **SFX Cue:** `string_pull.mp3` (frame `1030`), `paper_slide.mp3` (frame `1215`).

---

### S06 — Digital Master Fire Alarm & Cell Towers
- **SRT Timecode:** `00:00:47.581 -> 00:00:56.944`
- **Frame Range (30fps):** `1427 -> 1708` (`durationInFrames: 281`)
- **Voiceover Snippet:** "individual phone number, the Wireless Emergency Alert system works like a digital master fire alarm wired directly into every cell tower across a region."
- **Camera Transform:** `X: 2960, Y: 820`, `zoom: 1.06`, `rotate: 0.8deg`, `spring({ damping: 190, stiffness: 85 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `PHOTO_04` (`PHOTO_04.jpg` — menara seluler, grading `contrast(1.28) saturate(0.30) brightness(0.78)`) jatuh sebagai kartu `polaroid` di `(3280, 740)` via `pin-drop` pada frame `1580`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_01` panel kanan (`WIRELESS EMERGENCY ALERT`) menyala: sakelar induk crimson aktif pada frame `1490` dan jalur kabel merah merambat ke 3 ikon menara seluler via `evolvePath()`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (memberi ruang penuh pada perbandingan diagram & foto menara).
- **SFX Cue:** `mechanical_clunk.mp3` (frame `1490`), `pin_drop.mp3` (frame `1580`).

---

### S07 — Simultaneous Radio Broadcast
- **SRT Timecode:** `00:00:56.944 -> 00:01:05.870`
- **Frame Range (30fps):** `1708 -> 1976` (`durationInFrames: 268`)
- **Voiceover Snippet:** "When an authorized agency hits send, those towers broadcast a specialized radio packet simultaneously to every compatible handset within range. It"
- **Camera Transform:** `X: 3040, Y: 790`, `zoom: 1.18`, `rotate: 0deg`, `spring({ damping: 200, stiffness: 90 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `PHOTO_04` di kanan tetap menjadi latar tepi dengan sorotan lampu hangat.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_01` memancarkan 3 gelombang radio konsentris crimson pada frame `1760`; seluruh grid 12 ikon ponsel menyala serentak pada frame `1835` dengan label `SIMULTANEOUS BROADCAST`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No`.
- **SFX Cue:** `mouse_click.mp3` (frame `1745`), `phone_buzz_muted.mp3` (frame `1835`).

---

### S08 — Overriding Silent Switches
- **SRT Timecode:** `00:01:05.870 -> 00:01:14.351`
- **Frame Range (30fps):** `1976 -> 2231` (`durationInFrames: 255`)
- **Voiceover Snippet:** "bypasses network congestion, overrides silent switches, and triggers a harsh acoustic tone designed to wake people from a dead sleep."
- **Camera Transform:** `X: 3260, Y: 940`, `zoom: 1.15`, `rotate: -1.4deg`, `spring({ damping: 185, stiffness: 95 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_03` (`PhoneWeaAlert.tsx`, mode `missile`) muncul di `(3320, 940)` bergetar mikro; lencana kecil `SILENT MODE: OVERRIDDEN` menempel di sudut atas kartu pada frame `2045`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` pendek menghubungkan `PHOTO_04` `(3280, 820)` ke `UI_03` `(3320, 860)` pada frame `1985`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: holding_phone`, `expression: alarmed_wide` | Posisi: kiri bawah, hadir pada frame `2020–2225`.
- **SFX Cue:** `phone_buzz_muted.mp3` (frame `2050`).

---

### S09 — January 2018: Cold War Sirens Return
- **SRT Timecode:** `00:01:14.351 -> 00:01:28.383`
- **Frame Range (30fps):** `2231 -> 2651` (`durationInFrames: 420`)
- **Voiceover Snippet:** "In January 2018, that system carried extraordinary weight in Hawaii. Geopolitical tensions in the Pacific were running high, and just weeks earlier, state officials had resumed monthly nuclear warning siren tests for the first"
- **Camera Transform:** `X: 2800, Y: 1120`, `zoom: 1.04`, `rotate: 1.5deg`, `spring({ damping: 180, stiffness: 75 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `PHOTO_02` (`PHOTO_02.jpg` — tiang sirene Hawaii, grading `contrast(1.25) saturate(0.35) brightness(0.82) hue-rotate(-5deg)`) jatuh sebagai kartu `polaroid` di `(2760, 1130)` via `pin-drop` pada frame `2430` dengan label ketikan bawah `"MONTHLY NUCLEAR SIREN TESTS — RESUMED DEC 2017"`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` dari `UI_03` `(3240, 980)` menuju `PHOTO_02` `(2820, 1060)` via `evolvePath()` pada frame `2245`.
  - Cincin gelombang akustik vektor tipis menyebar dari kepala sirene di `PHOTO_02` pada frame `2500`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: idle_standing`, `expression: serious_reflective` | Posisi: kanan bawah, hadir pada frame `2260–2640`.
- **SFX Cue:** `string_pull.mp3` (frame `2245`), `pin_drop.mp3` (frame `2430`).

---

### S10 — Inside Diamond Head Crater (HI-EMA)
- **SRT Timecode:** `00:01:28.383 -> 00:01:42.414`
- **Frame Range (30fps):** `2651 -> 3072` (`durationInFrames: 421`)
- **Voiceover Snippet:** "time since the end of the Cold War. Inside a fortified underground facility carved into Diamond Head crater in Honolulu, the Hawaii Emergency Management Agency—known as HI-EMA served as the state's central nerve center. To the"
- **Camera Transform:** `X: 3120, Y: 1160`, `zoom: 1.06`, `rotate: -0.9deg`, `spring({ damping: 185, stiffness: 80 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `PHOTO_01` (`PHOTO_01.jpg` — kawah Diamond Head, grading `contrast(1.22) saturate(0.45) brightness(0.84) sepia(0.18)`) masuk via `pin-drop` di `(3020, 1120)` pada frame `2735` dengan label `"DIAMOND HEAD CRATER, HONOLULU"`.
  - `PHOTO_03` (`PHOTO_03.jpg` — ruang kendali EOC, grading `contrast(1.18) saturate(0.42) brightness(0.80) sepia(0.12)`) masuk via `slide-in` di `(3320, 1210)` pada frame `2880` dengan label `"HI-EMA CENTRAL NERVE CENTER"`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` dari `PHOTO_01` `(3020, 1040)` ke `PHOTO_03` `(3320, 1130)` via `evolvePath()` pada frame `2890`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: pointing_up`, `expression: focused_analytical` | Posisi: kiri bawah, masuk frame `2895–3065`.
- **SFX Cue:** `pin_drop.mp3` (frame `2735`), `paper_slide.mp3` (frame `2880`).

---

### S11 — The Hollywood Launch Illusion
- **SRT Timecode:** `00:01:42.414 -> 00:01:56.383`
- **Frame Range (30fps):** `3072 -> 3491` (`durationInFrames: 419`)
- **Voiceover Snippet:** "outside world, triggering a statewide ballistic missile warning seemed like a Hollywood launch sequence guarded by dual keys, strict checklists, and multi-layered clearances. In reality, the barrier between a routine Saturday"
- **Camera Transform:** `X: 3480, Y: 1030`, `zoom: 1.08`, `rotate: 0.5deg`, `spring({ damping: 195, stiffness: 85 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Kartu `blueprint` biru gelap (`#0B192C`) menampung `VEC_02` di `(3520, 1020)`, masuk via `slide-in` pada frame `3090`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_02` (`HollywoodVsRealityGate.tsx`): sisi kiri (`PUBLIC ASSUMPTION`) menggambar 4 gerbang pelindung (`DUAL KEYS`, `CHECKLISTS`, `CLEARANCES`, `LAUNCH`) via `evolvePath()` pada frame `3140–3340`. Saat kata *"In reality"* (frame `3395`), keempat gerbang mulai memudar.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (fokus penuh pada transformasi diagram blueprint).
- **SFX Cue:** `paper_slide.mp3` (frame `3090`), `mechanical_clunk.mp3` (frame `3240`).

---

### S12 — Reality: One Officer, One Unformatted Webpage
- **SRT Timecode:** `00:01:56.383 -> 00:02:02.785`
- **Frame Range (30fps):** `3491 -> 3684` (`durationInFrames: 193`)
- **Voiceover Snippet:** "morning Drill and statewide terror was a single watch officer staring at an unformatted webpage."
- **Camera Transform:** `X: 3620, Y: 1050`, `zoom: 1.05`, `rotate: 1.0deg`, `spring({ damping: 190, stiffness: 90 })` *(berhenti mulus tepat di Exit Camera State)*
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Kartu miniatur `UI_01` (`AlertPortalLinks.tsx`) muncul di sisi kanan `VEC_02` pada `(3780, 1050)` via `pin-drop` pada frame `3595` ("unformatted webpage").
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_02` sisi kanan (`ACTUAL SYSTEM`) menyisakan 1 garis tipis crimson langsung menuju ikon mouse tunggal (frame `3520`).
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: thinking_chin`, `expression: skeptical` | Posisi: kiri bawah, hadir pada frame `3510–3684`.
- **SFX Cue:** `pin_drop.mp3` (frame `3595`), `low_boom.mp3` (frame `3625`).