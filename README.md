# Raksha Bandhan Surprise Website ❤️

A premium, emotional, and highly interactive Raksha Bandhan surprise website created with love for the best sister ever. Built strictly with **pure HTML5, CSS3, and Vanilla JavaScript** — zero external frameworks or dependencies required.

## ✨ Features

- 🎁 **Hero / Opening Screen**: Full-screen entrance with animated CSS/SVG Rakhi mandala, glowing sparkles, particle confetti, and smooth reveal transition.
- 🌸 **Sister Introduction**: Elegant showcase photo frame with decorative Rakhi border and customizable text.
- 📸 **Interactive Memory Gallery**: Responsive 6-photo grid with a custom Vanilla JS Fullscreen Lightbox, keyboard navigation (`Left`/`Right`/`Esc`), and captions.
- 📜 **Our Bond Timeline**: 5 milestone cards depicting sibling growth with `IntersectionObserver` scroll-reveal animations.
- 💌 **Personal Letter**: Handwritten parchment-style card with wax stamp design and expandable reading toggle.
- 🧵 **Virtual Rakhi Ceremony**: Interactive Rakhi tying ceremony featuring gold glowing threads, promise status updates, and confetti bursts.
- 🔐 **Secret Password Unlock**: Locked mystery section with custom password modal prompt (default password: `sister`).
- 🎁 **3D Gift Box Reveal**: Interactive CSS 3D gift box with lid lift animation that reveals a heart-touching message.
- 💖 **Cinematic Finale**: Deep maroon and gold luxury card with ambient floating heart particles.
- 🎵 **Audio Controller**: Background music toggle with sound wave animation, state persistence (`sessionStorage`), and graceful fallbacks.
- ⚡ **Dynamic Fallbacks**: Auto-generated SVG graphics handle missing images/audio gracefully so the site never breaks.

## 🚀 Quick Start

No build tools or web servers are required!

1. Clone or download this repository.
2. Double-click or open `index.html` directly in any web browser.

## ⚙️ Personalization

To personalize the names, password, or messages, open `script.js` and edit the `config` object:

```javascript
const config = {
    sisterName: "Sister",
    brotherName: "Your Brother",
    secretPassword: "sister",
    introText: "...",
    letterHeading: "Dear Sis,",
    letterBody: "...",
    giftMessage: "...",
    finalMessage: "..."
};
```

To add personal photos, place your images in `assets/images/`:
- `sister.jpg`
- `memory1.jpg` through `memory6.jpg`

To add background music, place an MP3 track in `assets/audio/`:
- `raksha-bandhan.mp3`

## 🛠️ Built With

- **HTML5**
- **CSS3** (Variables, Flexbox, Grid, Keyframes, 3D Transforms)
- **Vanilla JavaScript** (ES6+, Canvas API, IntersectionObserver)
