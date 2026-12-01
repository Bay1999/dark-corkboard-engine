# STORYBOARD BATCH 3: THE MUSCLE MEMORY CLICK, STATEWIDE PANIC & THE 38-MINUTE MYSTERY
- **SRT Coverage:** `00:04:08.809` -> `00:06:17.549` (SRT Lines 55–82 + jeda transisi tepat sebelum Line 83)
- **Global Frame Range (30fps):** `7464` -> `11326` (`3862` frames total, ~2m 08.7s)
- **Entry Camera State:** `X: 4680, Y: 2560, zoom: 1.12, rotate: -0.8deg` (100% identik dengan `Exit Camera State` Batch 2)
- **Exit Camera State:** `X: 3580, Y: 2880, zoom: 1.04, rotate: 0.6deg` (Gerbang masuk Zona 5, siap mengupas One-Way Workflow di Batch 4)

---

### S20 — Clicking Live & The Generic Pop-up
- **SRT Timecode:** `00:04:08.809 -> 00:04:28.453`
- **Frame Range (30fps):** `7464 -> 8054` (`localStartFrame: 0`, `durationInFrames: 590`)
- **Voiceover Snippet:** "In the rush of a perceived life-or-death emergency, the officer clicked the live alert link instead of the Drill link. A single confirmation pop-up appeared on screen asking a generic question: Are you sure you want to send this Alert? Below it sat two plain buttons—Yes, and No. Why didn't that second prompt stop the"
- **Camera Transform:** `X: 4680 -> 4810, Y: 2560 -> 2590`, `zoom: 1.12 -> 1.24`, `rotate: -0.8deg -> 0deg`, `spring({ damping: 195, stiffness: 90 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_01` (`AlertPortalLinks.tsx`) di `(4680, 2500)` menampilkan kursor bergerak cepat dan mengklik baris `PACOM (CDW) - STATE ONLY` pada `localFrame: 120` ("clicked the live alert link").
  - `UI_02` (`GenericConfirmPopup.tsx`) muncul menimpa sisi kanan-tengah di `(4840, 2600)` via `spring()` pada `localFrame: 215` ("single confirmation pop-up").
  - Kotak sorotan tipis amber menandai tombol polos `[ Yes ]` dan `[ No ]` secara bergantian pada `localFrame: 440–510`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` pendek menghubungkan pin `UI_01` `(4680, 2410)` ke pin atas `UI_02` `(4840, 2490)` via `evolvePath()` pada `localFrame: 225` (`duration: 24f`).
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (fokus penuh pada detail klik dan dialog konfirmasi polos).
- **SFX Cue:** `mouse_click.mp3` (`localFrame: 120`), `ui_popup_ding.mp3` (`localFrame: 215`).

---

### S21 — Muscle Memory & Terms-of-Service Reflex
- **SRT Timecode:** `00:04:28.453 -> 00:04:49.223`
- **Frame Range (30fps):** `8054 -> 8677` (`localStartFrame: 590`, `durationInFrames: 623`)
- **Voiceover Snippet:** "mistake? Because the software displayed that exact same confirmation box during every routine test. When an operator clicks Yes on an identical pop-up hundreds of times during harmless Drills, the brain stops reading the words. It becomes pure muscle memory, like dismissing a software terms-of-service box without scanning a single line."
- **Camera Transform:** `X: 4860, Y: 2630`, `zoom: 1.16`, `rotate: 1.1deg`, `spring({ damping: 185, stiffness: 85 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_02` (`GenericConfirmPopup.tsx`) memicu animasi *ghost echo* (4 bayangan tipis tombol `[ Yes ]` terklik beruntun cepat pada `localFrame: 760`, `790`, `820`, `850`) diiringi lencana penghitung kecil `ROUTINE DRILLS: 100+ CLICKS` di atas kotak dialog.
  - Pada `localFrame: 1015` ("terms-of-service box"), kartu catatan kecil bergaya kertas gelap `AUTOPILOT REFLEX — TEXT IGNORED` masuk via `slide-in` di `(5080, 2710)`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - Lingkaran merah vektor tipis menggambar berulang mengelilingi tombol `[ Yes ]` via `evolvePath()` pada `localFrame: 920` untuk menggarisbawahi kebiasaan refleks.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: thinking_chin`, `expression: skeptical` (masuk `localFrame: 615`), berganti ke `pose: pointing_right`, `expression: focused_analytical` pada `localFrame: 940–1205` | Posisi: kiri bawah.
- **SFX Cue:** `mouse_click.mp3` (`localFrame: 760`, `790`, `820`, `850`), `paper_slide.mp3` (`localFrame: 1015`).

---

### S22 — Zero Second-Person Verification & 08:07 Transmission
- **SRT Timecode:** `00:04:49.223 -> 00:05:09.182`
- **Frame Range (30fps):** `8677 -> 9275` (`localStartFrame: 1213`, `durationInFrames: 598`)
- **Voiceover Snippet:** "Even more remarkably, the system enforced zero verification from a second human being. There was no co-sign requirement, no supervisor override, and no secondary passcode. At eight-oh-seven in the morning, clicking Yes instantly armed and transmitted the live warning across the Hawaiian islands. Within seconds, more"
- **Camera Transform:** `X: 4740, Y: 2780`, `zoom: 1.04`, `rotate: -0.9deg`, `spring({ damping: 180, stiffness: 90 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - 3 label strip bukti bergaya pita label merah-gelap jatuh berurutan di `(4540, 2720)` via `pin-drop` lalu dicoret tegas: `NO CO-SIGN` (`localFrame: 1335`), `NO SUPERVISOR OVERRIDE` (`localFrame: 1400`), `NO SECONDARY PASSCODE` (`localFrame: 1465`).
  - Pada `localFrame: 1585` ("eight-oh-seven... clicking Yes"), tombol `[ Yes ]` pada `UI_02` ditekan final dengan kilatan crimson tipis dan stempel waktu `08:07 AM — LIVE SENT` muncul di atasnya.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` tegang meluncur turun dari `UI_02` `(4840, 2680)` ke titik pusat peta `VEC_04` `(4860, 2860)` via `evolvePath()` mulai `localFrame: 1620` (`duration: 36f`).
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (membangun ketegangan saat seluruh pengaman dicoret dan transmisi 08:07 dilepas).
- **SFX Cue:** `pin_drop.mp3` (`localFrame: 1335`), `mechanical_clunk.mp3` (`localFrame: 1465`), `mouse_click.mp3` (`localFrame: 1585`), `low_boom.mp3` (`localFrame: 1615`), `string_pull.mp3` (`localFrame: 1620`).

---

### S23 — A Million Phones Erupt Across the Islands
- **SRT Timecode:** `00:05:09.182 -> 00:05:24.312`
- **Frame Range (30fps):** `9275 -> 9729` (`localStartFrame: 1811`, `durationInFrames: 454`)
- **Voiceover Snippet:** "than a million smartphones erupted with that unmistakable piercing tone and a message in all capital letters: Ballistic missile threat inbound to Hawaii. Seek immediate shelter. This is not a Drill. Across Honolulu, Maui, Kauai, and the Big"
- **Camera Transform:** `X: 4680, Y: 2900`, `zoom: 1.06`, `rotate: 0.4deg`, `spring({ damping: 195, stiffness: 95 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_03` (`PhoneWeaAlert.tsx`, mode `missile`) meluncur masuk via `slide-in` ke `(4450, 2900)` pada `localFrame: 1825`, bergetar mikro deterministik (`Math.sin(frame * 1.8)`) dengan teks kapital `"BALLISTIC MISSILE THREAT INBOUND TO HAWAII. SEEK IMMEDIATE SHELTER. THIS IS NOT A DRILL."` yang disorot baris demi baris pada `localFrame: 1970–2135`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_04` (`HawaiiIslandsRipple.tsx`) aktif penuh di `(4890, 2900)`: garis pantai kepulauan muncul via `evolvePath()`, disusul 4 cincin radar crimson memancar dari Oahu (`localFrame: 1860`), menyalakan pin label `HONOLULU` (`localFrame: 2180`), `MAUI` (`localFrame: 2205`), `KAUAI` (`localFrame: 2225`), dan `BIG ISLAND` (`localFrame: 2248`).
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (skala geografis penuh antara layar ponsel peringatan dan peta kepulauan Hawaii).
- **SFX Cue:** `phone_buzz_muted.mp3` (`localFrame: 1830`), `low_boom.mp3` (`localFrame: 2120`).

---

### S24 — Tunnels, Storm Drains & Less Than 15 Minutes
- **SRT Timecode:** `00:05:24.312 -> 00:05:43.456`
- **Frame Range (30fps):** `9729 -> 10304` (`localStartFrame: 2265`, `durationInFrames: 575`)
- **Voiceover Snippet:** "Island, everyday life shattered. Drivers abandoned their cars inside highway tunnels. Parents lifted children down into concrete storm drains, and families barricaded themselves inside windowless bathrooms, sending goodbye messages because they believed they had less than fifteen minutes to live."
- **Camera Transform:** `X: 4540, Y: 3130`, `zoom: 1.02`, `rotate: -1.3deg`, `spring({ damping: 180, stiffness: 80 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `PHOTO_07` (`PHOTO_07.jpg` — terowongan jalan raya Hawaii, grading `contrast(1.24) saturate(0.36) brightness(0.78) sepia(0.15)`) mendarat sebagai kartu `polaroid` di `(4330, 3130)` via `pin-drop` pada `localFrame: 2345` ("abandoned their cars inside highway tunnels") dengan catatan bawah `"HIGHWAY TUNNELS — CARS ABANDONED"`.
  - `PHOTO_08` (`PHOTO_08.jpg` — saluran air beton, grading `contrast(1.26) saturate(0.28) brightness(0.76) sepia(0.18)`) mendarat sebagai kartu `polaroid` di `(4690, 3180)` via `pin-drop` pada `localFrame: 2495` ("concrete storm drains") dengan catatan bawah `"STORM DRAINS & WINDOWLESS SHELTERS"`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` dari `VEC_04` `(4820, 2980)` bercabang ke pin `PHOTO_07` (`localFrame: 2355`) dan pin `PHOTO_08` (`localFrame: 2505`).
  - Cincin hitung mundur `< 15 MIN` dari `VEC_04` diperbesar sebagai indikator vektor melingkar di `(4960, 3110)` mulai `localFrame: 2715` ("less than fifteen minutes to live"), jarum berputar mundur dengan denyut crimson.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: holding_phone`, `expression: alarmed_wide` (masuk `localFrame: 2370`), lalu beralih ke `expression: serious_reflective` pada `localFrame: 2660–2830` | Posisi: kiri bawah.
- **SFX Cue:** `pin_drop.mp3` (`localFrame: 2345`, `2495`), `clock_tick_loop.mp3` (`localFrame: 2715`, volume rendah hingga akhir scene).

---

### S25 — 08:10 AM: Three Minutes Later Inside Diamond Head
- **SRT Timecode:** `00:05:43.456 -> 00:06:01.307`
- **Frame Range (30fps):** `10304 -> 10839` (`localStartFrame: 2840`, `durationInFrames: 535`)
- **Voiceover Snippet:** "Meanwhile, inside the Diamond Head bunker, the truth emerged almost immediately. Within three minutes—by eight-ten in the morning—watch officers checked with U-S Pacific Command and confirmed that no missile had been launched anywhere in the Pacific. Everyone inside the command room now knew"
- **Camera Transform:** `X: 4540 -> 3940, Y: 3130 -> 2930`, `zoom: 1.02 -> 1.08`, `rotate: -1.3deg -> 0.5deg`, `spring({ damping: 175, stiffness: 75 })` (kamera bergeser ke barat meninggalkan Zona 4 menuju perbatasan Zona 5).
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `PHOTO_03` (`PHOTO_03.jpg` — ruang kendali EOC, grading `contrast(1.18) saturate(0.42) brightness(0.80) sepia(0.12)`) masuk via `slide-in` di `(3900, 2940)` pada `localFrame: 2875` dengan pita label atas `"08:10 AM (+3 MIN) — DIAMOND HEAD BUNKER"`.
  - `PHOTO_05` (`PHOTO_05.jpg` — telepon meja, grading `contrast(1.20) saturate(0.38) brightness(0.82) sepia(0.20)`) mendarat di `(4170, 2860)` via `pin-drop` pada `localFrame: 3060` ("checked with U-S Pacific Command"), diikuti label verifikasi tebal `"PACOM CONFIRMED: NO MISSILE LAUNCHED"` yang menempel di atas kartu pada `localFrame: 3165`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` panjang menarik koneksi dari `PHOTO_08` `(4580, 3120)` ke `PHOTO_03` `(3980, 2940)` via `evolvePath()` pada `localFrame: 2850–2935`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (perubahan kontras cepat antara kepanikan pulau vs kejelasan di dalam bunker).
- **SFX Cue:** `string_pull.mp3` (`localFrame: 2850`), `paper_slide.mp3` (`localFrame: 2875`), `pin_drop.mp3` (`localFrame: 3060`), `mechanical_clunk.mp3` (`localFrame: 3165`).

---

### S26 — The Central Paradox: Why 38 Minutes?
- **SRT Timecode:** `00:06:01.307 -> 00:06:17.549`
- **Frame Range (30fps):** `10839 -> 11326` (`localStartFrame: 3375`, `durationInFrames: 487`)
- **Voiceover Snippet:** "the warning was a catastrophic mistake. Yet this raises an even deeper question about system design. If officials knew within three minutes that nobody was in danger, why did one point four million people remain trapped in sheer panic for thirty-eight minutes?"
- **Camera Transform:** `X: 3940 -> 3580, Y: 2930 -> 2880`, `zoom: 1.08 -> 1.04`, `rotate: 0.5deg -> 0.6deg`, `spring({ damping: 185, stiffness: 80 })` *(berhenti mulus tepat di Exit Camera State)*
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Kartu `blueprint` gelap untuk `VEC_06` mulai tersingkap di sisi kiri-tengah `(3420, 2890)` via `slide-in` pada `localFrame: 3440`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` dari `PHOTO_03` `(3820, 2940)` menyambung ke pin awal `VEC_06` `(3640, 2890)` pada `localFrame: 3455`.
  - `VEC_06` (`ThirtyEightMinuteTimeline.tsx`, mode *teaser open-loop*): garis sumbu muncul dari `08:07` ke `08:10` (`KNOWN FALSE`, `localFrame: 3560`), lalu sebuah braket arsir crimson panjang membentang ke kanan menandai ruang kosong misterius hingga `08:45` dengan angka besar **`38 MINUTES?`** pada `localFrame: 3730` ("thirty-eight minutes?").
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: shrugging_confused`, `expression: skeptical` | Posisi: kanan bawah, hadir pada `localFrame: 3480–3862`.
- **SFX Cue:** `paper_slide.mp3` (`localFrame: 3440`), `clock_tick_loop.mp3` (`localFrame: 3560`), `low_boom.mp3` (`localFrame: 3730`).