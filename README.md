# 🎈 Retro Card Studio

**Make a private, interactive 90s Retro Mini-OS greeting card and export it as a single offline `.html` file.**  
Zero servers. Zero accounts. Zero photo leaks. **0 bugs (probably).**

### 👉 [**Launch Retro Card Studio (Live App)**](https://mage-ayuxh11.github.io/retro-card-studio/)

---

## ✨ Why This Exists

Sending a plain `"hbd"` text to a best friend is medically unhealthy—and uploading personal photos to random cloud e-card sites or public repos is a privacy nightmare.

**Retro Card Studio** runs 100% inside your browser. It compresses your photos locally, bundles your chosen song, wishes, themes, and interactive retro desktop apps into **one standalone `.html` file** that you can send directly over WhatsApp, Telegram, Discord, or email. Your photos never leave your device.

---

## 🖥️ What's Inside the Card

- **Guided 8-Step Interactive Desktop:**
  1. **Special Delivery Splash Screen** — 1-tap boot shutter that unlocks audio and starts the soundtrack automatically.
  2. **`cake.exe` / `surprise.exe`** — Flickering candles, a dodging *"Cancel +1 Year"* troll button, and a full-page celebration with confetti, bunting, and ceiling-sticking poppable balloons.
  3. **`memories_slideshow.exe`** — Unlimited photos (auto-compressed locally) with a vintage camera shutter animation, Polaroid developing effect, resizable frame, aspect-fit toggles, and click-to-zoom lightbox.
  4. **`read_me.txt`** — Lined notebook letter with a taped featured Polaroid and occasion date stamp.
  5. **`reasons.exe`** — Interactive Compliment Jar that pops out notes on click.
  6. **`wishlist.doc`** — Redeemable birthday coupons saved in `localStorage`.
  7. **`time_capsule.txt`** — Sealed note for next year + card stats.
  8. **`final_gift.exe`** — Secret wish reveal + link back to the Studio so anyone can make their own.
- **90s Mini Stereo & Old Radio Filter:** Always-docked top-right stereo with a spinning CD, spinning cassette reels, bass-pulsing speaker grille, live EQ bars, custom audio upload (`.mp3` / `.m4a` / `.ogg` or built-in lo-fi chords), and a real-time **Web Audio API Old Radio Filter** (vintage bandpass EQ + warm drive + adjustable vinyl crackle + analog tuning sweep).
- **Draggable Retro Widgets:**
  - **Flip-Calendar** with live birthday countdown (`IT'S TODAY!!` / `X days to go!`)
  - **Tamagotchi Pet Buddy** (Feed, Pet, and Party modes with 8-bit chirps & hearts)
  - **Peel-Off Sticky Notes** (receiver can add, color-change, write, and drag their own notes)
  - **Lucky Scratch-Off Ticket** (rub off metallic silver foil to reveal hidden fortunes)
  - **Mini Doodle Sketchpad** (draw & pin stickers onto the desktop)
  - **Desk Toy Remote** (Sparkle Rain, Spawn Balloon, Confetti Burst, Live Theme Switcher)
  - **`⚠️ DO NOT PEEL` Prank Sticky Stack** (multi-layer meme trap with peel physics & comic SFX)
- **Extra Retro Polish:** Resizable & maximizable windows, Messy Desk vs. Tidy Cascade toggle, CRT scanline & glitch shimmer mode, clickable taskbar clock gags, fake `free_cake_download.exe`, and `about_dev.exe`.

---

## 🎨 Customization Options

| Category | Options |
| :--- | :--- |
| **Occasions** | Birthday, Best Friend / Appreciation, Anniversary, Congratulations |
| **Themes** | Pastel Gingham, Warm Cream, Sage Matcha, Midnight Starlight (Dark) |
| **Tone / Vibe** | Goofy / Chaotic Bestie 😂 *(default)*, Sweet & Wholesome ♡ |
| **Live Tokens** | Typing a name updates `{{name}}`, `{{sender}}`, and `{{relation}}` everywhere automatically |

---

## 🚀 How to Use

1. Open the [**Live Studio**](https://mage-ayuxh11.github.io/retro-card-studio/).
2. Pick an **Occasion**, **Theme**, **Vibe**, and **Date**, then enter names and customize the wishes (or hit **Smart Preset**).
3. Upload as many photos as you want, optionally attach a favorite song (`.mp3`), and tweak the **CRT** / **Old Radio Filter** defaults.
4. Preview both **Desktop** and **Mobile** layouts live, then click **Download Card (.html)**.
5. Send the downloaded `.html` file to your friend!

> **Mobile Viewing Tip:** On Android, open the `.html` file directly in **Chrome**. On iPhone, tap **Share → Open in Safari** (in-app chat previews restrict JavaScript/audio).

---

## 🔒 Privacy & Tech Stack

- **100% Static & Zero Dependencies:** Pure vanilla HTML, CSS, JavaScript, Canvas API, and Web Audio API.
- **No Backend / No Tracking:** Nothing is uploaded anywhere; photos and audio are converted to embedded data URLs right inside your browser.
- **Offline Forever:** The exported `.html` file works without an internet connection.

---

## 🛠️ Run Locally

```bash
git clone [https://github.com/mage-ayuxh11/retro-card-studio.git](https://github.com/mage-ayuxh11/retro-card-studio.git)
cd retro-card-studio
python3 -m http.server 8000
