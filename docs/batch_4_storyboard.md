# STORYBOARD BATCH 4: THE ONE-WAY WORKFLOW, HYDRANT ANALOGY & VIRAL DROPDOWN MYTH
- **SRT Coverage:** `00:06:17.549` -> `00:08:21.379` (SRT Lines 83–110 + jeda transisi tepat sebelum Line 111)
- **Global Frame Range (30fps):** `11326` -> `15041` (`3715` frames total, ~2m 03.8s)
- **Entry Camera State:** `X: 3580, Y: 2880, zoom: 1.04, rotate: 0.6deg` (100% identik dengan `Exit Camera State` Batch 3)
- **Exit Camera State:** `X: 1120, Y: 2660, zoom: 1.06, rotate: -0.7deg` (Zona 6: Viral Dropdown Myth & FCC Audit, siap untuk hentakan stempel FCC di Batch 5)

---

### S27 — The One-Way Workflow Blind Spot
- **SRT Timecode:** `00:06:17.549 -> 00:06:39.989`
- **Frame Range (30fps):** `11326 -> 12000` (`localStartFrame: 0`, `durationInFrames: 674`)
- **Voiceover Snippet:** "The answer lies in an architectural blind spot that engineers call a one-way workflow. The alert software had been built with pre-written templates to launch a missile warning, a tsunami alert, or an Amber Alert—but it had no button, no template, and no pre-authorized procedure to retract a false alarm once it had been broadcast. At eight-thirteen, six minutes after the"
- **Camera Transform:** `X: 3580 -> 2960, Y: 2880 -> 2840`, `zoom: 1.04 -> 1.16`, `rotate: 0.6deg -> -0.6deg`, `spring({ damping: 185, stiffness: 80 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_04` (`OneWayDashboard.tsx`) tersemat di pusat Zona 5 `(2950, 2840)` via `pin-drop` pada `localFrame: 35`.
  - Tiga kartu template aktif menyala berurutan mengikuti narasi: `[BALLISTIC MISSILE]` (`localFrame: 270`), `[TSUNAMI WARNING]` (`localFrame: 315`), `[AMBER ALERT]` (`localFrame: 365`).
  - Pada `localFrame: 425` ("no button, no template"), sorotan kamera sedikit mendekat ke kotak kosong bergaris putus-putus crimson `FALSE ALARM RETRACTION TEMPLATE — NONE CONFIGURED` yang berkedip halus `ERROR: NO TEMPLATE`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` dari pin kiri `VEC_06` `(3320, 2890)` menarik garis ke pin atas `UI_04` `(2950, 2700)` via `evolvePath()` pada `localFrame: 15–55`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: pointing_right`, `expression: focused_analytical` (masuk `localFrame: 95`), beralih ke `pose: shrugging_confused`, `expression: skeptical` pada `localFrame: 440–660` | Posisi: kiri bawah.
- **SFX Cue:** `string_pull.mp3` (`localFrame: 15`), `pin_drop.mp3` (`localFrame: 35`), `mechanical_clunk.mp3` (`localFrame: 270`, `425`).

---

### S28 — 08:13 AM Switch Off & The Flooded Hydrant Analogy
- **SRT Timecode:** `00:06:39.989 -> 00:07:01.464`
- **Frame Range (30fps):** `12000 -> 12644` (`localStartFrame: 674`, `durationInFrames: 644`)
- **Voiceover Snippet:** "initial error, operators managed to cancel the alert inside the system so that new phones entering cell range would not receive it. However, turning off that broadcast switch was like shutting a fire hydrant after the entire neighborhood was already flooded—it sent zero notification to the millions of phones that had already displayed the warning."
- **Camera Transform:** `X: 2960 -> 2620, Y: 2840 -> 2950`, `zoom: 1.16 -> 1.05`, `rotate: -0.6deg -> 0.9deg`, `spring({ damping: 185, stiffness: 85 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Pada `UI_04` `(2950, 2840)`, sakelar `ACTIVE BROADCAST` bergeser tegas dari `ON` ke `OFF` pada `localFrame: 755` ("cancel the alert inside the system"), namun lencana `DELIVERED TO 1.4M+ HANDSETS` tetap menyala crimson.
  - Kartu `blueprint` gelap untuk `VEC_05` masuk via `slide-in` di `(2540, 2970)` pada `localFrame: 945`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` dari sakelar `UI_04` `(2840, 2880)` menyambung ke katup atas `VEC_05` `(2660, 2920)` via `evolvePath()` pada `localFrame: 955`.
  - `VEC_05` (`HydrantOneWayFlow.tsx`): katup `BROADCAST SWITCH — 8:13 AM` berputar menutup via `spring()` pada `localFrame: 1020` ("shutting a fire hydrant"), aliran pipa kiri berhenti menjadi `0`, sedangkan bak kanan `1.4M+ FLOODED PHONES` tetap penuh `100%` dengan label merah menyala `NO RETURN CHANNEL` pada `localFrame: 1180`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (fokus penuh pada kontras antara sakelar UI dan mekanika katup-cairan).
- **SFX Cue:** `mechanical_clunk.mp3` (`localFrame: 755`, `1020`), `paper_slide.mp3` (`localFrame: 945`), `low_boom.mp3` (`localFrame: 1180`).

---

### S29 — Drafting From Scratch & FEMA Coordination Delay
- **SRT Timecode:** `00:07:01.464 -> 00:07:20.006`
- **Frame Range (30fps):** `12644 -> 13200` (`localStartFrame: 1318`, `durationInFrames: 556`)
- **Voiceover Snippet:** "Worse still, issuing a brand-new statewide Wireless Emergency Alert to correct the mistake required drafting custom text from scratch and coordinating authorization with federal officials at FEMA. Without a pre-approved cancellation script ready to click, leadership hesitated over wording and protocol while"
- **Camera Transform:** `X: 2620 -> 2480, Y: 2950 -> 3220`, `zoom: 1.05 -> 1.12`, `rotate: 0.9deg -> -0.4deg`, `spring({ damping: 190, stiffness: 80 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - Tiga kartu catatan indeks bergaya kertas birokrasi gelap mendarat bertahap di atas sumbu waktu di `(2460, 3140)` via `pin-drop`:
    1. `STEP 1: DRAFT CUSTOM TEXT FROM SCRATCH` (`localFrame: 1475`)
    2. `STEP 2: COORDINATE FEDERAL AUTHORIZATION (FEMA)` (`localFrame: 1585`)
    3. `BOTTLENECK: NO PRE-APPROVED SCRIPT — WORDING HESITATION` (`localFrame: 1710`, disorot garis crimson).
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_06` (`ThirtyEightMinuteTimeline.tsx`) tampil di bagian bawah Zona 5 `(2480, 3330)`: penanda waktu bergerak lambat melewati `08:13` menuju `08:19` dengan arsir crimson memanjang secara kontinu.
  - `RedString` pendek menghubungkan ketiga kartu catatan birokrasi secara berurutan via `evolvePath()` pada `localFrame: 1595` dan `1720`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: thinking_chin`, `expression: stressed_sweat` | Posisi: kanan bawah, hadir pada `localFrame: 1410–1860`.
- **SFX Cue:** `pin_drop.mp3` (`localFrame: 1475`, `1585`), `paper_slide.mp3` (`localFrame: 1710`), `clock_tick_loop.mp3` (`localFrame: 1690`, volume pelan).

---

### S30 — 08:20 AM: The Social Media Blind Spot
- **SRT Timecode:** `00:07:20.006 -> 00:07:43.394`
- **Frame Range (30fps):** `13200 -> 13902` (`localStartFrame: 1874`, `durationInFrames: 702`)
- **Voiceover Snippet:** "the clock kept ticking. At eight-twenty—thirteen minutes into the crisis—the agency posted a public correction on Twitter and Facebook. While that message relieved people actively refreshing social media, it left hundreds of thousands of residents, elderly citizens, tourists without roaming data, and families hiding inside concrete basements completely unaware that they were safe."
- **Camera Transform:** `X: 2480 -> 2180, Y: 3220 -> 2960`, `zoom: 1.12 -> 1.06`, `rotate: -0.4deg -> 0.8deg`, `spring({ damping: 185, stiffness: 80 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_05` (`SocialMediaPost.tsx`) meluncur masuk via `slide-in` di `(2160, 2930)` pada `localFrame: 2015` ("posted a public correction on Twitter and Facebook"), menampilkan unggahan `@Hawaii_EMA` pukul `8:20 AM (+13 MIN)`: `"NO missile threat to Hawaii."`
  - Pada `localFrame: 2180`, bilah pembanding bawah di dalam `UI_05` terisi secara asimetris: porsi kecil slate (`ACTIVE SOCIAL USERS: NOTIFIED`) lalu porsi panjang crimson (`OFFLINE / BASEMENTS / NO ROAMING: UNREACHED`) bertumbuh selaras penyebutan `ELDERLY`, `NO ROAMING DATA`, dan `CONCRETE BASEMENTS` (`localFrame: 2280–2480`).
- **Layer 2 (Red Strings & Vector Mechanics):**
  - Pin node `08:20 (SOCIAL POST)` menyala pada `VEC_06` di tepi bawah-kanan (`localFrame: 1965`), dengan `RedString` terhubung naik ke `UI_05` `(2160, 3050)` via `evolvePath()`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: holding_phone`, `expression: serious_reflective` | Posisi: kiri bawah, hadir pada `localFrame: 2120–2560`.
- **SFX Cue:** `clock_tick_loop.mp3` (`localFrame: 1874–1965`), `paper_slide.mp3` (`localFrame: 2015`), `low_boom.mp3` (`localFrame: 2480`).

---

### S31 — 08:45 AM: The Second WEA After 38 Minutes
- **SRT Timecode:** `00:07:43.394 -> 00:08:03.141`
- **Frame Range (30fps):** `13902 -> 14494` (`localStartFrame: 2576`, `durationInFrames: 592`)
- **Voiceover Snippet:** "It was not until eight-forty-five in the morning—thirty-eight agonizing minutes after the first alarm—that a second Wireless Emergency Alert finally buzzed across Hawaii's cell networks: There is no missile threat or danger to the State of Hawaii. Repeat. False Alarm. When news cameras and investigators examined the"
- **Camera Transform:** `X: 2180 -> 1820, Y: 2960 -> 2860`, `zoom: 1.06 -> 1.12`, `rotate: 0.8deg -> 0deg`, `spring({ damping: 190, stiffness: 85 })`
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `UI_03` (`PhoneWeaAlert.tsx`, mode `retract`) masuk via `pin-drop` di `(1740, 2830)` pada `localFrame: 2740` ("second Wireless Emergency Alert finally buzzed"), menampilkan layar slate/hijau pucat dengan penanda `8:45 AM (+38 MIN)` dan teks `"There is no missile threat or danger to the State of Hawaii. Repeat. False Alarm."` yang disorot tenang pada `localFrame: 2880–3035`.
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `VEC_06` (`ThirtyEightMinuteTimeline.tsx`) melengkapi sumbu hingga titik akhir `08:45 (WEA RETRACTION)` pada `localFrame: 2630`, mengunci blok arsir crimson penuh `35 MIN KNOWN FALSE / 38 MIN TOTAL` tepat di bawah kartu bukti.
  - `RedString` dari node `08:45` pada `VEC_06` terhubung ke pin bawah `UI_03` (`localFrame: 2750`).
- **Layer 3 (<Stickman/> Rig):**
  - `Active: No` (memberi ruang bersih bagi kontras visual ketegangan 38 menit menuju kelegaan pesan koreksi 08:45).
- **SFX Cue:** `pin_drop.mp3` (`localFrame: 2740`), `phone_buzz_muted.mp3` (`localFrame: 2755`), `mechanical_clunk.mp3` (`localFrame: 2630`).

---

### S32 — Transition to Zona 6: The Viral Dropdown Screenshot
- **SRT Timecode:** `00:08:03.141 -> 00:08:21.379`
- **Frame Range (30fps):** `14494 -> 15041` (`localStartFrame: 3168`, `durationInFrames: 547`)
- **Voiceover Snippet:** "aftermath, another layer of confusion emerged. State officials shared an image of a simple dropdown menu with the press to illustrate how an operator might select the wrong option, and that screenshot went viral around the world as the ultimate symbol of terrible user-interface design."
- **Camera Transform:** `X: 1820 -> 1120, Y: 2860 -> 2660`, `zoom: 1.12 -> 1.06`, `rotate: 0deg -> -0.7deg`, `spring({ damping: 175, stiffness: 75 })` *(berhenti mulus tepat di Exit Camera State)*
- **Layer 1 (Dark Corkboard, Public Photos & Native Docs/UI):**
  - `PHOTO_09` (`PHOTO_09.jpg` — kamera berita & mikrofon konferensi pers, grading `contrast(1.20) saturate(0.40) brightness(0.82) sepia(0.10)`) masuk sebagai kartu `polaroid` di `(1320, 2630)` via `pin-drop` pada `localFrame: 3255` ("State officials shared an image... with the press").
  - `UI_06` (`ViralDropdownMyth.tsx`, state `pre-stamp` — tanpa stempel merah dulu) masuk via `slide-in` di `(960, 2670)` pada `localFrame: 3340` ("simple dropdown menu"), menampilkan daftar dropdown terbuka dengan opsi `Missile alert` tepat di bawah `Test missile alert`.
  - Lencana pita atas `"VIRAL AROUND THE WORLD"` tersemat ringan di sudut atas `UI_06` pada `localFrame: 3550` (menyiapkan *twist* stempel `POST-INCIDENT RECREATION` tepat di awal Batch 5).
- **Layer 2 (Red Strings & Vector Mechanics):**
  - `RedString` panjang menarik koneksi dari Zona 5 `(1740, 2830)` melintasi papan ke Zona 6 `(1320, 2560)` via `evolvePath()` pada `localFrame: 3180–3260`, lalu menyambung pendek ke `UI_06` `(960, 2580)` pada `localFrame: 3350`.
- **Layer 3 (<Stickman/> Rig):**
  - `Active: Yes` | `pose: pointing_up`, `expression: skeptical` | Posisi: kanan bawah, hadir pada `localFrame: 3390–3715` (isyarat visual bahwa gambar viral ini menyimpan kejanggalan).
- **SFX Cue:** `string_pull.mp3` (`localFrame: 3180`), `pin_drop.mp3` (`localFrame: 3255`), `paper_slide.mp3` (`localFrame: 3340`).