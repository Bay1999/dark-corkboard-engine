# STORYBOARD BATCH 2: SHIFT-CHANGE FRACTURE, CONTRADICTORY SCRIPT & IDENTICAL LINKS
- **SRT Coverage:** `00:02:02.785` -> `00:04:08.809` (SRT Lines 28–54)
- **Global Frame Range (30fps):** `3684` -> `7464` (`3780` frames total, ~2m 06.0s)
- **Entry Camera State:** `X: 3620, Y: 1050, zoom: 1.05, rotate: 1.0deg` (100% identik dengan `Exit Camera State` Batch 1)
- **Exit Camera State:** `X: 4680, Y: 2560, zoom: 1.12, rotate: -0.8deg` (Zona 4: The Interface Trap & Panic Wave, siap lanjut ke Batch 3)

---

### S13 — 08:05 AM Shift Handover & Unannounced Drill
- **SRT Timecode:** `00:02:02.785 -> 00:02:17.256`
- **Frame Range (30fps):** `3684 -> 4118` (`localStartFrame: 0`, `durationInFrames: 434`)
- **Voiceover Snippet:** "The chain reaction began at roughly eight-oh-five in the morning on Saturday, January thirteenth, 2018, right in the middle of a shift handover at the State Warning Point. An outgoing night-shift supervisor decided to run an unannounced internal Drill to test the alertness of the incoming day-shift officers."
- **Camera Transform:** `X: 3620 -> 4620, Y: 1050 -> 1020`, `zoom: 1.05 -> 1.02`, `rotate: 1.0deg -> -0.6deg`, `spring({ damping: 180, stiffness: 75 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Papan Zona 3 terbuka: label pita `"08:05 AM — SHIFT HANDOVER"` tersemat di `(4540, 880)` pada frame `30` (`pin-drop`).
  - `PHOTO_03` (`PHOTO_03.jpg` — ruang kendali EOC, grading `contrast(1.18) saturate(0.42) brightness(0.80) sepia(0.12)`) masuk di `(4580, 1060)` via `slide-in` pada frame `75` sebagai penanda lokasi shift handover.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` panjang menghubungkan pin Zona 2 `(3780, 1050)` ke pin Zona 3 `(4540, 960)` via `evolvePath()` pada frame `15–95`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: thinking_chin`, `expression: focused_analytical` | Posisi: kiri bawah, hadir pada frame `110–434`.
- **SFX Cue:** `string_pull.mp3` (frame `15`), `pin_drop.mp3` (frame `30`), `paper_slide.mp3` (frame `75`).

---

### S14 — No Coordination & Simulated PACOM Call
- **SRT Timecode:** `00:02:17.256 -> 00:02:35.674`
- **Frame Range (30fps):** `4118 -> 4670` (`localStartFrame: 434`, `durationInFrames: 552`)
- **Voiceover Snippet:** "Crucially, he never coordinated this surprise exercise with the incoming day-shift supervisor. To make the test feel realistic, the outgoing supervisor picked up a phone and simulated an incoming call from U-S Pacific Command or PACOM."
- **Camera Transform:** `X: 4780, Y: 1080`, `zoom: 1.08`, `rotate: 0.7deg`, `spring({ damping: 190, stiffness: 85 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `PHOTO_05` (`PHOTO_05.jpg` — gagang telepon meja, grading `contrast(1.20) saturate(0.38) brightness(0.82) sepia(0.20)`) masuk via `pin-drop` di `(4840, 1040)` pada frame `560` ("picked up a phone").
  - Kartu label kecil `"NO COORDINATION WITH INCOMING SUPERVISOR"` muncul via `slide-in` di `(4640, 1240)` pada frame `465` lalu diberi garis bawah merah tipis.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` pendek menghubungkan `PHOTO_03` `(4620, 1080)` ke `PHOTO_05` `(4840, 1040)` via `evolvePath()` pada frame `570`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (fokus pada bukti telepon dan catatan tidak adanya koordinasi).
- **SFX Cue:** `paper_slide.mp3` (frame `465`), `pin_drop.mp3` (frame `560`).

---

### S15 — Opening & Closing Drill Framing
- **SRT Timecode:** `00:02:35.674 -> 00:02:48.635`
- **Frame Range (30fps):** `4670 -> 5059` (`localStartFrame: 986`, `durationInFrames: 389`)
- **Voiceover Snippet:** "Following standard procedure, he opened and closed the call with the required Drill phrase: exercise, exercise, exercise. Here was the first microscopic fracture."
- **Camera Transform:** `X: 4920, Y: 1120`, `zoom: 1.14`, `rotate: -0.5deg`, `spring({ damping: 200, stiffness: 90 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `DOC_01` (`ShiftScriptDoc.tsx` — skrip telepon bertekstur kertas `paper_fiber_texture.jpg`) masuk via `pin-drop` di `(4960, 1120)` pada frame `1015`.
  - *Highlighter sweep* abu-abu redup menyapu Baris 1 (`"EXERCISE, EXERCISE, EXERCISE."`) pada frame `1180–1240` dan Baris 3 pada frame `1250–1310`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - Pin kecil bertanda `"FRACTURE #1"` muncul di tepi atas `DOC_01` pada frame `1320` ("first microscopic fracture").
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: pointing_right`, `expression: skeptical` | Posisi: kiri bawah, hadir pada frame `1040–1375`.
- **SFX Cue:** `pin_drop.mp3` (frame `1015`), `paper_slide.mp3` (frame `1180`), `low_boom.mp3` (frame `1325`).

---

### S16 — "This Is Not a Drill" Inside the Script
- **SRT Timecode:** `00:02:48.635 -> 00:03:02.647`
- **Frame Range (30fps):** `5059 -> 5479` (`localStartFrame: 1375`, `durationInFrames: 420`)
- **Voiceover Snippet:** "Inside the body of that very same phone script, the supervisor read out the exact phrasing reserved for a real-world emergency: This is not a Drill. Think of that like a flight instructor announcing at the start of a lesson that everything is a simulation, and then screaming ten"
- **Camera Transform:** `X: 5010, Y: 1150`, `zoom: 1.32`, `rotate: 0deg`, `spring({ damping: 200, stiffness: 100 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Kamera melakukan *zoom-in* ke bagian tengah `DOC_01`; *highlighter sweep* crimson menyapu tajam kalimat `"THIS IS NOT A DRILL"` pada frame `1545–1605`, sementara Baris 1 & 3 meredup (`opacity: 0.25`).
  - `PHOTO_06` (`PHOTO_06.jpg` — panel kokpit pesawat, grading `contrast(1.22) saturate(0.45) brightness(0.80)`) masuk sebagai kartu `polaroid` di `(5240, 1220)` via `slide-in` pada frame `1650` (analogi instruktur penerbangan).
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` menghubungkan sorotan `"THIS IS NOT A DRILL"` pada `DOC_01` ke `PHOTO_06` pada frame `1660`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (fokus penuh pada kontras teks skrip dan panel kokpit).
- **SFX Cue:** `paper_slide.mp3` (frame `1545`), `pin_drop.mp3` (frame `1650`).

---

### S17 — Cognitive Stress Filter & Believed Threat
- **SRT Timecode:** `00:03:02.647 -> 00:03:23.425`
- **Frame Range (30fps):** `5479 -> 6103` (`localStartFrame: 1795`, `durationInFrames: 624`)
- **Voiceover Snippet:** "seconds later that the left engine is actually on fire. Under sudden cognitive stress, the human brain filters out background context and locks onto the highest-threat signal. One day-shift watch officer heard the words, This is not a Drill, missed the opening framing, and genuinely believed an actual ballistic missile was heading straight toward Hawaii."
- **Camera Transform:** `X: 4860, Y: 1380`, `zoom: 1.06`, `rotate: -1.1deg`, `spring({ damping: 185, stiffness: 80 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Kartu `blueprint` gelap menampung `VEC_03` di `(4880, 1420)` via `pin-drop` pada frame `1845`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_03` (`CognitiveThreatFilter.tsx`): jarum pengukur stres naik ke zona merah pada frame `1920`; gelombang abu-abu (`"EXERCISE..."`) terpotong di corong filter pada frame `2040`, sedangkan lonjakan crimson (`"THIS IS NOT A DRILL"`) menembus ke `THREAT BELIEVED: 100%` pada frame `2150`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: shocked_hands_up`, `expression: stressed_sweat` | Posisi: kiri bawah, hadir pada frame `1870–2410`.
- **SFX Cue:** `pin_drop.mp3` (frame `1845`), `mechanical_clunk.mp3` (frame `2040`), `low_boom.mp3` (frame `2150`).

---

### S18 — Collision with the Software Interface
- **SRT Timecode:** `00:03:23.425 -> 00:03:44.151`
- **Frame Range (30fps):** `6103 -> 6725` (`localStartFrame: 2419`, `durationInFrames: 622`)
- **Voiceover Snippet:** "That human misunderstanding collided immediately with the second layer of the trap—the software interface itself. Looking to follow emergency protocol, the watch officer opened the state's web-based alert origination tool. Instead of a modern, color-coded dashboard that physically separated practice sandboxes from live broadcast controls, the screen displayed a crowded page of plain-text"
- **Camera Transform:** `X: 4720, Y: 2150 -> 2480`, `zoom: 0.92 -> 1.08`, `rotate: -1.1deg -> 0.6deg`, `spring({ damping: 180, stiffness: 70 })` (kamera turun menyusuri benang merah ke Zona 4).
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_01` (`AlertPortalLinks.tsx`) tersemat di `(4680, 2500)` dalam bingkai `screen` via `pin-drop` pada frame `2680` ("crowded page of plain-text").
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` panjang turun dari Zona 3 `(4880, 1520)` ke Zona 4 `(4680, 2380)` via `evolvePath()` pada frame `2435–2545`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: holding_magnifying_glass`, `expression: focused_analytical` | Posisi: kiri bawah, hadir pada frame `2560–2835`.
- **SFX Cue:** `string_pull.mp3` (frame `2435`), `low_boom.mp3` (frame `2470`), `pin_drop.mp3` (frame `2680`).

---

### S19 — Two Identical Hyperlinks Side by Side
- **SRT Timecode:** `00:03:44.151 -> 00:04:08.809`
- **Frame Range (30fps):** `6725 -> 7464` (`localStartFrame: 3041`, `durationInFrames: 739`)
- **Voiceover Snippet:** "hyperlinks. On that interface, the link to trigger a live statewide missile warning labeled PACOM C-D-W State Only—sat directly beside the link for a practice exercise, labeled Drill PACOM C-D-W State Only. Same font. Same black-and-white styling. No red warning border, and no locked safety gate."
- **Camera Transform:** `X: 4680, Y: 2560`, `zoom: 1.12 -> 1.35`, `rotate: 0.6deg -> -0.8deg`, `spring({ damping: 195, stiffness: 85 })` *(berhenti mulus tepat di Exit Camera State)*
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_01` (`AlertPortalLinks.tsx`) diperbesar: sorotan kotak tipis crimson menyorot berdampingan `PACOM (CDW) - STATE ONLY` dan `DRILL - PACOM (CDW) - STATE ONLY` pada frame `3140`.
  - Tiga label kecil bergaya catatan di sisi kanan (`SAME FONT`, `NO RED BORDER`, `NO SAFETY GATE`) muncul berurutan pada frame `3420`, `3510`, dan `3600` lalu diberi tanda silang/seru merah.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - Panah vektor kecil crimson menghubungkan kedua baris tautan identik tersebut pada frame `3220` untuk menekankan kemiripan visualnya.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (fokus penuh pada ketajaman tipografi kedua tautan identik menjelang klik maut di Batch 3).
- **SFX Cue:** `paper_slide.mp3` (frame `3420`), `mechanical_clunk.mp3` (frame `3600`).