# STORYBOARD BATCH 5: FCC AUDIT, FIVE DOMINOES, SYSTEM OVERHAUL & GRAND FINALE
- **SRT Coverage:** `00:08:21.379` -> `00:10:32.000` (SRT Lines 111–138 + 30 frame / 1 detik *outro fade-out*)
- **Global Frame Range (30fps):** `15041` -> `18960` (`3919` frames total, ~2m 10.6s)
- **Entry Camera State:** `X: 1120, Y: 2660, zoom: 1.06, rotate: -0.7deg` (100% identik dengan `Exit Camera State` Batch 4)
- **Exit Camera State:** `X: 2950, Y: 1900, zoom: 0.42, rotate: 0deg` (Grand Pull-Out pusat papan Zona 7 memperlihatkan seluruh jejaring benang merah sebelum *fade-out*)

---

### S33 — April 2018 FCC Report & The Dropdown Stamp Slam
- **SRT Timecode:** `00:08:21.379 -> 00:08:35.920`
- **Frame Range (30fps):** `15041 -> 15478` (`localStartFrame: 0`, `durationInFrames: 437`)
- **Voiceover Snippet:** "Yet when the Federal Communications Commission—the FCC—released its official investigative report in April 2018, it revealed an ironic twist. That famous dropdown menu was actually a post-incident recreation, not the real"
- **Camera Transform:** `X: 1120 -> 1020, Y: 2660 -> 2620`, `zoom: 1.06 -> 1.16`, `rotate: -0.7deg -> 0.4deg`, `spring({ damping: 190, stiffness: 85 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `DOC_02` (`FccReportCover.tsx` — sampul laporan resmi FCC April 2018 bertekstur `paper_fiber_texture.jpg`) masuk via `pin-drop` di `(1240, 2540)` pada `localFrame: 55` ("official investigative report in April 2018").
  - Pada `localFrame: 315` ("post-incident recreation, not the real"), `UI_06` (`ViralDropdownMyth.tsx`) di `(960, 2670)` memicu animasi *stamp slam* diagonal raksasa berwarna crimson: **`POST-INCIDENT RECREATION — NOT ACTUAL SCREEN`** (disertai getaran kamera mikro deterministik selama 8 frame).
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` dari pin atas `DOC_02` `(1240, 2410)` menyambung ke pin `UI_06` `(960, 2560)` via `evolvePath()` pada `localFrame: 175` (`duration: 28f`).
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: holding_magnifying_glass`, `expression: realization` | Posisi: kiri bawah, hadir pada `localFrame: 70–430`.
- **SFX Cue:** `pin_drop.mp3` (`localFrame: 55`), `string_pull.mp3` (`localFrame: 175`), `stamp_slam.mp3` (`localFrame: 315`).

---

### S34 — The Real Production Interface: A Dense Wall of Links
- **SRT Timecode:** `00:08:35.920 -> 00:08:51.337`
- **Frame Range (30fps):** `15478 -> 15940` (`localStartFrame: 437`, `durationInFrames: 462`)
- **Voiceover Snippet:** "screen. The actual production interface was even more hazardous—a dense wall of nearly identical text links with zero visual distinction between practice Drills and live statewide emergencies. Across its findings, the FCC documented a"
- **Camera Transform:** `X: 1020 -> 880, Y: 2620 -> 2880`, `zoom: 1.16 -> 1.12`, `rotate: 0.4deg -> -0.5deg`, `spring({ damping: 185, stiffness: 85 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_06` (yang sudah berstempel merah) bergeser tipis ke pinggir atas layar sebagai pembanding, sementara `UI_01` (`AlertPortalLinks.tsx`) masuk via `slide-in` tajam di `(860, 2900)` pada `localFrame: 485` dengan pita label atas `"ACTUAL PRODUCTION SCREEN — WALL OF PLAIN LINKS"`.
  - Sorotan kotak tipis crimson memindai seluruh daftar tautan dari atas ke bawah pada `localFrame: 615–795` ("zero visual distinction between practice Drills and live statewide emergencies").
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` menghubungkan `DOC_02` `(1240, 2680)` turun ke `UI_01` `(860, 2790)` via `evolvePath()` pada `localFrame: 495`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (memaksimalkan kontras visual antara mitos dropdown berstempel vs dinding tautan asli).
- **SFX Cue:** `paper_slide.mp3` (`localFrame: 485`), `mechanical_clunk.mp3` (`localFrame: 615`).

---

### S35 — The Five FCC Findings & Domino Cascade
- **SRT Timecode:** `00:08:51.337 -> 00:09:09.839`
- **Frame Range (30fps):** `15940 -> 16495` (`localStartFrame: 899`, `durationInFrames: 555`)
- **Voiceover Snippet:** "textbook cascade of human-system friction: an uncoordinated Drill during a shift change, contradictory phrasing inside a phone script, an interface that disguised high-consequence triggers in plain sight, the absence of a two-person rule, and a missing retraction mechanism."
- **Camera Transform:** `X: 880 -> 1340, Y: 2880 -> 2840`, `zoom: 1.12 -> 1.02`, `rotate: -0.5deg -> 0.6deg`, `spring({ damping: 185, stiffness: 80 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `DOC_02` (`FccReportCover.tsx`, lembar temuan terbuka) tampil penuh di `(1120, 2820)`: 5 poin temuan muncul dan digarisbawahi tinta crimson via `evolvePath()` persis saat disebut narator:
    1. `1. Uncoordinated Shift-Change Drill` (`localFrame: 985`)
    2. `2. Contradictory Phone Script` (`localFrame: 1080`)
    3. `3. Identical Plain-Text Links` (`localFrame: 1170`)
    4. `4. No Two-Person Verification` (`localFrame: 1295`)
    5. `5. Missing Retraction Mechanism` (`localFrame: 1370`)
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_07` (`FiveDominoCascade.tsx`, mode `cascade`) mendarat di sisi kanan `(1580, 2850)` via `pin-drop` pada `localFrame: 925`.
  - Lima balok domino berlabel (`SHIFT DRILL`, `SCRIPT`, `PLAIN LINKS`, `NO 2-PERSON`, `NO RETRACT`) roboh berurutan via `spring()` pada `localFrame: 1000`, `1095`, `1185`, `1310`, dan `1385`, memicu denyut peringatan crimson di akhir rantai.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: pointing_right`, `expression: focused_analytical` | Posisi: kiri bawah, hadir pada `localFrame: 940–1445`.
- **SFX Cue:** `pin_drop.mp3` (`localFrame: 925`), `mechanical_clunk.mp3` (`localFrame: 1000`, `1095`, `1185`, `1310`, `1385`), `low_boom.mp3` (`localFrame: 1410`).

---

### S36 — Transition to Zona 7: The Two-Person Verification Rule
- **SRT Timecode:** `00:09:09.839 -> 00:09:32.602`
- **Frame Range (30fps):** `16495 -> 17178` (`localStartFrame: 1454`, `durationInFrames: 683`)
- **Voiceover Snippet:** "In the wake of the investigation, emergency agencies overhauled the invisible rules governing public warnings. Hawaii immediately implemented a strict two-person verification rule, ensuring that no single operator can ever send a live alert alone—a second watch officer must independently review and co-sign the transmission. The software interface was redesigned to physically"
- **Camera Transform:** `X: 1340 -> 2760, Y: 2840 -> 1920`, `zoom: 1.02 -> 1.06`, `rotate: 0.6deg -> -0.5deg`, `spring({ damping: 170, stiffness: 65 })` (kamera menyusuri benang merah diagonal naik menuju pusat papan Zona 7).
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `PHOTO_10` (`PHOTO_10.jpg` — dua petugas meninjau monitor bersama, grading `contrast(1.16) saturate(0.48) brightness(0.84) sepia(0.10)`) masuk sebagai kartu `polaroid` di `(2580, 1900)` via `pin-drop` pada `localFrame: 1645` ("strict two-person verification rule") dengan label bawah `"MANDATORY TWO-PERSON VERIFICATION"`.
  - `UI_07` (`RedesignedDualPortal.tsx`) masuk via `slide-in` di `(2980, 1920)` pada `localFrame: 1790`; lencana `OPERATOR 1 CO-SIGN [✓]` tercentang pada `localFrame: 1890`, diikuti `OPERATOR 2 CO-SIGN [✓]` pada `localFrame: 1995` ("independently review and co-sign").
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` panjang menarik koneksi dari Zona 6 `(1580, 2750)` diagonal menuju pusat Zona 7 `(2580, 1810)` via `evolvePath()` pada `localFrame: 1465–1580`, lalu menyambung pendek ke `UI_07` `(2980, 1810)` pada `localFrame: 1805`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: blocking_stop`, `expression: focused_analytical` | Posisi: kiri bawah, hadir pada `localFrame: 1670–2120`.
- **SFX Cue:** `string_pull.mp3` (`localFrame: 1465`), `pin_drop.mp3` (`localFrame: 1645`), `paper_slide.mp3` (`localFrame: 1790`), `mouse_click.mp3` (`localFrame: 1890`, `1995`).

---

### S37 — Physical Sandbox Separation, Instant Cancel & National Rules
- **SRT Timecode:** `00:09:32.602 -> 00:09:58.195`
- **Frame Range (30fps):** `17178 -> 17946` (`localStartFrame: 2137`, `durationInFrames: 768`)
- **Voiceover Snippet:** "separate training environments from live broadcast tools, and pre-written false-alarm cancellation templates were built directly into the workflow so an accidental broadcast can be reversed in seconds rather than thirty-eight minutes. At the national level, FEMA and the FCC updated Wireless Emergency Alert rules so agencies could run realistic end-to-end tests in isolated modes without ever risking public airwaves."
- **Camera Transform:** `X: 2760 -> 3120, Y: 1920 -> 1940`, `zoom: 1.06 -> 1.10`, `rotate: -0.5deg -> 0.4deg`, `spring({ damping: 190, stiffness: 80 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Pada `UI_07` `(2980, 1920)`: garis pembatas vertikal tengah terkunci tegas via `evolvePath()` pada `localFrame: 2170`, memisahkan zona biru `TRAINING SANDBOX (ISOLATED — NO PUBLIC AIRWAVES)` di kiri dari zona crimson `LIVE BROADCAST PORTAL` di kanan.
  - Pada `localFrame: 2335` ("pre-written false-alarm cancellation templates"), tombol `[ INSTANT FALSE-ALARM RETRACTION ]` menyala terang dengan lencana `SECONDS, NOT 38 MIN` pada `localFrame: 2470`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_07` (`FiveDominoCascade.tsx`, mode `locked-circuit`) muncul di sisi kanan `(3380, 1960)` via `slide-in` pada `localFrame: 2565` ("At the national level, FEMA and the FCC updated...").
  - Tiga pengaman horizontal (`2-PERSON CO-SIGN`, `SANDBOX`, `INSTANT CANCEL`) turun mengunci sela balok domino via `spring()` pada `localFrame: 2630`, `2700`, dan `2770`; domino #1 dicoba goyang namun tertahan sempurna tanpa merobohkan sistem.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (fokus bersih pada arsitektur solusi `UI_07` dan mekanika pemutus rantai `VEC_07`).
- **SFX Cue:** `mechanical_clunk.mp3` (`localFrame: 2170`, `2630`, `2700`, `2770`), `mouse_click.mp3` (`localFrame: 2335`), `paper_slide.mp3` (`localFrame: 2565`).

---

### S38 — Beyond the Single Scapegoat
- **SRT Timecode:** `00:09:58.195 -> 00:10:13.081`
- **Frame Range (30fps):** `17946 -> 18392` (`localStartFrame: 2905`, `durationInFrames: 446`)
- **Voiceover Snippet:** "When a critical system fails in full view of the public, human instinct naturally searches for a single scapegoat—one distracted worker, one careless mouse click. Yet the 2018 Hawaii false missile alert revealed a far more uncomfortable"
- **Camera Transform:** `X: 3120 -> 2950, Y: 1940 -> 1900`, `zoom: 1.10 -> 0.96`, `rotate: 0.4deg -> 0deg`, `spring({ damping: 185, stiffness: 70 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Kartu catatan kecil berbingkai kertas gelap `"ONE DISTRACTED WORKER / ONE CARELESS CLICK"` tersemat di `(2950, 1680)` via `pin-drop` pada `localFrame: 3060`, lalu dicoret garis crimson menyilang halus pada `localFrame: 3210` ("revealed a far more uncomfortable").
- **Layer 2 (Red Strings & Vector Mechanics):**
  - Enam jalur `RedString` tipis dari Zona 1–6 mulai berpendar pelan menyatu ke pin pusat Zona 7 `(2950, 1900)` sebagai penanda kesatuan sebab-akibat sistemik (`localFrame: 3220–3350`).
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: idle_standing`, `expression: serious_reflective` (masuk `localFrame: 2930`), beralih tenang ke `pose: thinking_chin` pada `localFrame: 3190–3350` | Posisi: kiri bawah.
- **SFX Cue:** `pin_drop.mp3` (`localFrame: 3060`), `low_boom.mp3` (`localFrame: 3210`).

---

### S39 — Engineered Into the Screen (Grand Corkboard Pull-Out & Outro)
- **SRT Timecode:** `00:10:13.081 -> 00:10:32.000`
- **Frame Range (30fps):** `18392 -> 18960` (`localStartFrame: 3351`, `durationInFrames: 568`)
- **Voiceover Snippet:** "truth about modern technology. Whenever an interface allows a single unverified click to trigger irreversible panic, while forcing human beings to improvise an exit during an active crisis, the failure was already engineered into the screen long before anyone sat down at the keyboard."
- **Camera Transform:** `X: 2950, Y: 1900`, `zoom: 0.96 -> 0.42`, `rotate: 0deg`, `interpolate(..., { extrapolateRight: 'clamp' })` dengan kurva halus `Easing.inOut(Easing.cubic)` sepanjang `localFrame: 3360 -> 3870` *(berhenti tepat di Exit Camera State: seluruh kanvas Dark Corkboard Zona 1–7 terlihat utuh dari atas)*.
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Saat kamera mundur perlahan, seluruh kartu bukti utama di Zona 1–7 tetap terpasang utuh di papan gabus gelap; sorotan lampu meja hangat menyinari pusat papan sementara pinggiran gelap (*vignette*) menguat.
  - Pada `localFrame: 3745` ("engineered into the screen long before anyone sat down at the keyboard"), garis batas tipis crimson di sekeliling `UI_01` (Zona 1 & 4) dan `UI_04` (Zona 5) berpendar lembut sekali sebelum redup tenang.
  - **Outro Fade-Out (`localFrame: 3889 -> 3919`, 30 frames / 1 detik):** Lapisan gelap `#0B0A09` naik `opacity: 0 -> 1` secara mulus menutup video tepat di frame `18960`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - Seluruh jaringan benang merah (`Zona 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7`) terlihat menyatu membentuk peta investigasi penuh saat kamera mencapai `zoom: 0.42`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: double_check_nod`, `expression: serious_reflective` | Posisi: kiri bawah, hadir tenang pada `localFrame: 3351–3840`, lalu keluar pelan (`opacity: 1 -> 0` selama 25 frame) sebelum *fade-out* final.
- **SFX Cue:** `string_pull.mp3` (`localFrame: 3370`, volume halus), `low_boom.mp3` (`localFrame: 3745`, ekor gema lembut memudar ke senyap).