# 🚨 The ₹500 Trap — Investigation Portal

> A cybersecurity awareness site that documents a digital fraud case: a fake Android reward app that promised ₹500 in 24 hours and then asked for WhatsApp access and call/SMS forwarding.

![Status](https://img.shields.io/badge/status-live-brightgreen)
![License](https://img.shields.io/badge/license-educational-blue)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-orange)
![Size](https://img.shields.io/badge/size-%3C100KB-lightgrey)

## 🌐 Live Site

**👉 https://rg100152.github.io/the-500-trap/**

## 📖 About

This portal tells the story of "The ₹500 Trap" — a suspicious Android APK that lured users with a ₹500 reward, then requested WhatsApp Linked Devices access and call/SMS forwarding. No screenshots are published. Every claim is labelled **Reported**, **Observed**, or **Unverified**.

Built for educational awareness only.

## ✨ Features

- 🕸️ Dark onion-site (Tor-style) aesthetic
- 📱 Mobile responsive (collapses sidebar below 768px)
- 🖱️ Timeline rows highlight on click
- 📋 Expandable technical detail cards
- ✅ Safety checklist with live progress counter
- 📋 One-click copy of the report summary
- ⬆️ Back-to-top button after scroll
- 🧭 Smooth scroll navigation
- 🚧 Under-construction banner + hit counter
- ♿ Semantic HTML with aria labels

## 🗂️ File Structure

```
/
├── index.html      # All HTML
├── style.css       # All CSS (dark onion theme)
├── script.js       # Vanilla JS
├── CONTENT.md      # Source of truth for all text
└── README.md       # This file
```

## 🛠️ Tech Stack

- Pure HTML5 + CSS3 + vanilla JavaScript
- No frameworks, no build step, no CDN
- System fonts only (Courier New monospace)
- Works fully offline after first load
- Total size under 100KB

## 🚀 Run Locally

```bash
git clone https://github.com/Rg100152/the-500-trap.git
cd the-500-trap
# open index.html in any browser
```

## 📦 Deploy (GitHub Pages)

Already deployed. To redeploy after changes:

```bash
git add .
git commit -m "Update site"
git push origin main
```

GitHub Pages auto-rebuilds from the `main` branch (`/` root).

## ⚠️ Ethical Boundaries

- Never collect visitor credentials
- Never ask for WhatsApp OTPs
- Never include working forwarding commands
- Never include or link malicious APK files
- Never publish phone numbers or real identities
- Never invent screenshots or fake evidence
- Always label findings as Reported / Observed / Unverified

## 👤 Credits

Research & Documentation: **Raj Gautam**
- GitHub: https://github.com/Rg100152

## 📜 Disclaimer

This investigation is for educational awareness only. Observations come from a single testing session and may not represent the full behaviour of the application. No malicious files, phone numbers, or interception instructions are published.

---

*"Think Before You Trust. Verify Before You Connect."*
