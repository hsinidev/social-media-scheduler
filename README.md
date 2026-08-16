# Vibrant Social Glow — Unified Social Media Scheduler & Publisher

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-18-purple?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Engine](https://img.shields.io/badge/Rust-Chrono%20Scheduler%20Daemon-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![Platforms](https://img.shields.io/badge/Channels-X%20%7C%20LinkedIn%20%7C%20Instagram%20%7C%20Bluesky-blueviolet?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-green?style=for-the-badge)

**Omnichannel Social Publishing, Visual Timeline & Queue, Platform-Specific Live Previews, and Native Background Scheduling Daemon.**

[Live Documentation](https://hsini.dev) • [Architecture Spec](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-exe-projects/issues)

</div>

---

## ⚡ Overview

**Vibrant Social Glow (`18-social-media-scheduler`)** is an enterprise social media command workstation engineered for Growth Marketers, Content Creators, and Social Media Directors. Powered by **Tauri v2**, an embedded **Rust Chrono Background Scheduling Daemon**, **SQLite WAL token & queue storage**, and a **React 19 Vibrant Social Glow Studio**, it schedules and auto-publishes content simultaneously across X (Twitter), LinkedIn, Instagram, and Bluesky, transcodes media locally, and renders pixel-accurate platform previews.

---

## 🎨 Visual Identity: "Vibrant Social Glow (Visual Publishing Calendar & Queue)"

- **Deep Violet Void (`#08070d`)**: High-contrast dark studio canvas.
- **Dark Studio Glass (`#110f1c` / `#1a162b`)**: Elevated timeline cards and channel pill slots.
- **Vibrant Magenta Glow (`#ec4899`)**: Primary engagement highlights and preview action buttons.
- **Electric Violet (`#8b5cf6`)**: Primary gradient buttons and active scheduler state.
- **X / Twitter Blue (`#1d9bf0`)**: 280-character circle meters and tweet header badges.
- **LinkedIn Blue (`#0a66c2`)**: Thought-leadership formatted post preview accents.
- **Bluesky Sky Blue (`#38bdf8`)**: AT Protocol indicators.

---


---

## 📸 Application Showcase

![Vibrant Social Glow — Unified Social Media Scheduler & Publisher](./18.png)

---

## 🌟 Key Capabilities & Highlights

- 📅 **Interactive Visual Timeline & Queue**: Toggle between Week Timeline and Kanban Queue with drag-and-drop rescheduling.
- 📱 **Pixel-Accurate Multi-Platform Previews**:
  - **X Preview**: Real-time 280-character countdown meter, thread splitter, and engagement metrics.
  - **LinkedIn Preview**: Formatted thought-leadership preview with "see more" line break indicator.
  - **Instagram / Bluesky Previews**: Aspect ratio validator (1:1, 4:5, 9:16) and AT Protocol records.
- ⏰ **Low-Memory Rust Background Scheduling Daemon**: Precision Chrono timer dispatches pending posts within `< 2 seconds` of target timestamps.
- 🔥 **Optimal Engagement Window Heatmap**: AI-tuned best posting windows (e.g. 2:30 PM EST Today).
- 📊 **3-Format Asset Exporters**: 1-click export to Calendar Schedule CSV (`.csv`), Apple/Google Calendar feed (`.ics`), and Full Social Backup JSON (`.json`).
- 🧠 **Universal AI Model Integration**: Generates viral hooks and thread splits using Gemini 1.5 Flash, GPT-4o, Claude 3.5 Sonnet, or local air-gapped Ollama (`deepseek-r1`).
- 📦 **100% Offline Standalone Windows Executable**: Zero cloud reliance with embedded SQLite WAL database and native OAuth2 credential vault.

---

## 🏗️ Architecture & Pipeline

```mermaid
graph TD
    A["Draft Post + Attach Media"] --> B["Rust Media Transcoder (Image / Video Resizer)"]
    B --> C["Platform-Specific Text Formatter (X 280-char / LinkedIn)"]
    C --> D["Local SQLite Scheduled Queue (social_scheduler.db)"]
    D --> E["React 19 Visual Calendar Grid"]
    D -->|"Scheduled Time Arrives"| F["Rust Background Scheduler Daemon"]
    F -->|"OAuth2 API Call"| G["X / Twitter API v2 (POST /2/tweets)"]
    F -->|"OAuth2 API Call"| H["LinkedIn UGC API (POST /v2/ugcPosts)"]
    F -->|"AT Protocol Call"| I["Bluesky API (com.atproto.repo.createRecord)"]
```

---

## 🗄️ Database Schema & Storage Protocol

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `social_accounts` | Connected platform handles, display names, and encrypted OAuth tokens | Primary Key |
| `scheduled_posts` | Master content, overrides, scheduled timestamps, and publish statuses | `idx_posts_schedule` |
| `post_targets` | Target account IDs, external post URLs, and delivery status | Foreign Keys |
| `media_attachments` | Local media file paths, MIME types, and dimensions | `post_id` Cascading |

---

## 📦 Dual-Distribution Directory Structure

```
apps/18-social-media-scheduler/dist/
├── desktop/
│   └── 18-social-media-scheduler.exe     # Standalone Offline Windows Binary
└── web/
    ├── index.html                         # Production SPA entrypoint
    ├── profile.png                        # Developer Avatar Asset
    └── assets/                            # Optimized JS/CSS bundles
```

---

## 🛠️ Getting Started

### 1. Run in Development Mode
```bash
# Start frontend dev server
pnpm dev

# Run native desktop app via Tauri
pnpm tauri dev
```

### 2. Build Standalone Offline Executable
```bash
pnpm tauri build --no-bundle
```

---

## 👨‍💻 Author & Lead Architect

**HSINI MOHAMED**  
*Lead Systems Architect & Full-Stack Developer*

- 🌐 **Master Portfolio**: [https://hsini.dev](https://hsini.dev)
- 🐙 **GitHub**: [@hsinidev](https://github.com/hsinidev)
- 💼 **LinkedIn**: [in/hsinidev](https://linkedin.com/in/hsinidev/)
- 🐦 **Twitter / X**: [@hsini_dev](https://twitter.com/hsini_dev)
- 📬 **Direct Contact**: [contact@hsini.dev](mailto:contact@hsini.dev)

---

## 📄 License
This project is licensed under the **MIT License**.
