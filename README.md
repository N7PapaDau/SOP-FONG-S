# FONG'S ALLWIN 3D — Interactive Yarn Package Dyeing Machine Simulator

Interactive 3D web simulation & operator training guide for the **FONG'S ALLWIN / ALLWIN+ High Temperature Package Dyeing Machine** (SUS 316Ti, 140°C, 5.2 bar, LLR 1:4).

## Features
- **Interactive 3D Machine Model**: Click directly on any machine part or numbered hotspot (`01`–`14`) to focus and inspect its purpose, operational role, technical specs, SOP, and troubleshooting.
- **3 Languages**: Vietnamese (`VN`), Bengali / Bangladesh (`বাংলা`), and Korean (`한국어`), with shareable `?lang=vi|bn|ko` URLs.
- **Live Operational Simulations**: Inside-Out (`I→O`), Outside-In (`O→I`) with 180° flow reversal, Progressive Chemical Dosing, `AIR+` Rinsing, Lid Opening & Yarn Carrier Loading, X-Ray Cutaway view, and live dye color preview.
- **Desktop & Mobile Friendly**: Responsive touch controls and mobile bottom-sheet inspection card. Zero build step required — pure static HTML/CSS/ES Modules with bundled minified Three.js in `vendor/three/`.

## Local Run
```bash
node server.mjs
```
Then open `http://127.0.0.1:5173` (or your LAN Wi-Fi IP on port `5173`).
