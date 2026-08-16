# Unified Social Media Scheduler & Publisher (`18-social-media-scheduler`)

**Application ID**: `18`  
**Domain**: Social Media Marketing, Omnichannel Publishing & Media Scheduling Operations  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Vibrant Social Glow (Visual Publishing Calendar & Queue)"
Designed to feel like a modern, high-energy social media command center, featuring vibrant pink-to-purple sunset glows, clean dark glass panels, an interactive monthly/weekly calendar grid, and pixel-perfect multi-platform post previews.

- **Primary Color Palette**:
  - `bg-base`: `#08070d` (Deep Violet Void)
  - `surface-canvas`: `#110f1c` (Dark Studio Canvas)
  - `surface-card`: `#1a162b` (Elevated Calendar Slot & Post Card)
  - `accent-pink`: `#ec4899` (Vibrant Magenta Glow)
  - `accent-purple`: `#8b5cf6` (Primary Action Electric Violet)
  - `accent-twitter`: `#1d9bf0` (X / Twitter Blue)
  - `accent-linkedin`: `#0a66c2` (LinkedIn Professional Blue)
  - `border-social`: `#28233f` (Subtle 1px Glass Border)
  - `text-primary`: `#faf5ff` (Pure White with subtle lavender tint)
  - `text-secondary`: `#9ca3af` (Muted Steel)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace Scheduler Font: `JetBrains Mono` (for ISO timestamps, character count countdowns `242/280`, and media aspect ratios `16:9`)
  - Platform Badges: Clean rounded pills with official social network logos

- **Window Layout & Structure (Visual Calendar & Multi-Platform Composer)**:
  - **Zone 1 (Top Connected Channels Bar - 70px fixed)**:
    - Connected Channel Avatars: `● @DevTeam_ (X/Twitter)`, `● DevTeam Corp (LinkedIn)`, `● @devteam_official (Instagram)`, `● @devteam.bsky.social (Bluesky)`.
    - Quick Metrics: Scheduled Posts This Week (`28`), Posts Dispatched Today (`6`), Best Engagement Window Badge (`🔥 Best Time Today: 2:30 PM EST`).
  - **Zone 2 (Left Visual Calendar & Queue - 540px fixed)**:
    - Interactive Calendar Grid (Toggle: `Month View`, `Week Timeline`, `Kanban Queue`).
    - Drag-and-drop scheduled post blocks with platform icons, media thumbnails, and scheduled times.
  - **Zone 3 (Right Multi-Platform Composer & Live Preview - Fluid Flex-1)**:
    - Unified Composer: Master text input with media attachment dropzone (images, GIFs, MP4).
    - Multi-Platform Preview Switcher:
      - **X Preview**: Real-time 280-character circle meter and thread splitter.
      - **LinkedIn Preview**: Formatted thought-leadership preview with "see more" line break indicator.
      - **Instagram / Threads Preview**: Aspect ratio validator (1:1, 4:5, 9:16).

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
SaaS companies and creators waste hours logging into 4 separate social media apps every day or pay $50–$150/month for web schedulers that compress images poorly, suffer session timeouts, and lack local draft privacy.

### Operational Solution
A native desktop scheduling suite that securely stores OAuth tokens locally, runs a low-memory background scheduling daemon in Rust, transcodes media using local hardware encoders, and publishes content simultaneously across X, LinkedIn, Meta, and Bluesky.

```mermaid
graph TD
    A["User Drafts Post + Drops Media"] --> B["Rust Media Transcoder (Image / Video Resizer)"]
    B --> C["Platform-Specific Text Formatter (X 280-char / LinkedIn)"]
    C --> D["Local SQLite Scheduled Queue"]
    D --> E["React 19 Visual Calendar Grid"]
    D -->|"Scheduled Time Arrives"| F["Rust Background Scheduler Daemon"]
    F -->|"OAuth2 API Call"| G["X / Twitter API v2 (POST /2/tweets)"]
    F -->|"OAuth2 API Call"| H["LinkedIn UGC API (POST /v2/ugcPosts)"]
    F -->|"AT Protocol API Call"| I["Bluesky API (com.atproto.repo.createRecord)"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: social_scheduler.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS social_accounts (
    id TEXT PRIMARY KEY,                       -- UUID v4
    platform TEXT CHECK(platform IN ('twitter', 'linkedin', 'instagram', 'bluesky', 'mastodon')) NOT NULL,
    account_handle TEXT NOT NULL,
    display_name TEXT NOT NULL,
    avatar_url TEXT,
    encrypted_oauth_tokens TEXT NOT NULL,      -- Access + Refresh tokens encrypted via Windows DPAPI
    token_expires_at DATETIME,
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS scheduled_posts (
    id TEXT PRIMARY KEY,                       -- UUID v4
    master_content TEXT NOT NULL,
    custom_overrides_json TEXT,                -- Platform-specific tailored text overrides
    scheduled_for DATETIME NOT NULL,
    status TEXT CHECK(status IN ('draft', 'scheduled', 'publishing', 'published', 'failed')) DEFAULT 'scheduled',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS post_targets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id TEXT NOT NULL REFERENCES scheduled_posts(id) ON DELETE CASCADE,
    account_id TEXT NOT NULL REFERENCES social_accounts(id) ON DELETE CASCADE,
    external_post_id TEXT,                     -- Returned ID after publishing
    external_post_url TEXT,
    publish_status TEXT CHECK(publish_status IN ('pending', 'published', 'failed')) DEFAULT 'pending',
    error_message TEXT,
    published_at DATETIME
);

CREATE TABLE IF NOT EXISTS media_attachments (
    id TEXT PRIMARY KEY,                       -- UUID v4
    post_id TEXT NOT NULL REFERENCES scheduled_posts(id) ON DELETE CASCADE,
    file_path TEXT NOT NULL,
    media_type TEXT CHECK(media_type IN ('image', 'video', 'gif')) NOT NULL,
    width INTEGER,
    height INTEGER,
    file_size_bytes INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_posts_schedule ON scheduled_posts(scheduled_for, status);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct ScheduledPostDTO {
    pub id: String,
    pub content: String,
    pub scheduled_for: String,
    pub platforms: Vec<String>,
    pub media_paths: Vec<String>,
    pub status: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct PublishResultDTO {
    pub success: bool,
    pub published_urls: Vec<String>,
    pub errors: Vec<String>,
}

#[command]
pub async fn get_scheduled_calendar(start_date: String, end_date: String) -> Result<Vec<ScheduledPostDTO>, String> {
    // Queries SQLite returning scheduled posts within date range
    Ok(vec![])
}

#[command]
pub async fn save_scheduled_post(post: ScheduledPostDTO) -> Result<String, String> {
    // Saves post and schedules background alarm
    Ok("post_991823".into())
}

#[command]
pub async fn publish_post_immediately(post_id: String) -> Result<PublishResultDTO, String> {
    // Triggers multi-platform API calls concurrently
    Ok(PublishResultDTO {
        success: true,
        published_urls: vec!["https://x.com/user/status/189283019".into()],
        errors: vec![],
    })
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface ScheduledPost {
  id: string;
  content: string;
  scheduled_for: string;
  platforms: Array<'twitter' | 'linkedin' | 'instagram' | 'bluesky'>;
  media_paths: string[];
  status: 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed';
}

export interface SocialAccountInfo {
  id: string;
  platform: 'twitter' | 'linkedin' | 'instagram' | 'bluesky';
  account_handle: string;
  display_name: string;
  avatar_url: string | null;
}
```

---

## 🌐 5. External APIs, OAuth Endpoints & Social Protocols

| Platform | Protocol | Publish Endpoint | Auth Mechanism |
| :--- | :--- | :--- | :--- |
| **X / Twitter API v2** | HTTPS REST | `POST https://api.twitter.com/2/tweets` | OAuth 2.0 PKCE (User Context) |
| **LinkedIn Community API** | HTTPS REST | `POST https://api.linkedin.com/v2/ugcPosts` | OAuth 2.0 (`w_member_social`) |
| **Bluesky Social** | AT Protocol | `POST https://bsky.social/xrpc/com.atproto.repo.createRecord` | App Password / JWT Session |
| **Meta Graph API** | HTTPS REST | `POST https://graph.facebook.com/v19.0/{page_id}/feed` | Page Access Token |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [X API v2 Tweet Creation](https://developer.twitter.com/en/docs/twitter-api/tweets/manage-tweets/api-reference/post-tweets) - *Publishing tweets with media IDs*
- [LinkedIn Share on LinkedIn](https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/share-on-linkedin) - *UGC post creation*
- [AT Protocol Documentation](https://atproto.com/guides/overview) - *Decentralized social posting*

### Reference GitHub Repositories
- [twitterdev/twitter-api-typescript-sdk](https://github.com/twitterdev/twitter-api-typescript-sdk) - *Twitter SDK patterns*
- [bluesky-social/atproto](https://github.com/bluesky-social/atproto) - *Official AT Protocol client*

### Realistic Scheduled Post Mock Payload (`test_data/scheduled_post.json`)
```json
{
  "post_id": "post_881923a",
  "scheduled_for": "2026-08-15T18:30:00Z",
  "master_content": "We just open-sourced our entire suite of 50 desktop automation tools built with Tauri v2 and React 19! 🚀\n\n→ 100% offline-first architecture\n→ Sub-50ms local SQLite vector search\n→ Zero duplicate node_modules across 50 apps\n\nCheck out the GitHub repo below! 👇",
  "targets": [
    { "platform": "twitter", "handle": "@AntigravityDev", "status": "scheduled" },
    { "platform": "linkedin", "handle": "Antigravity Engineering", "status": "scheduled" }
  ],
  "media": [
    { "file_path": "C:/Media/hero_monorepo_banner.png", "aspect_ratio": "16:9" }
  ]
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: Multi-Platform OAuth2 Token Manager**:
  - Implement OAuth2 PKCE login flows for X, LinkedIn, and Meta.
  - Automatically refresh expiring access tokens in the background without user intervention.
- [ ] **Phase 2: Media Validation & Local Transcoder**:
  - Validate image dimensions, file sizes, and aspect ratios per platform requirements.
  - Transcode videos to standard H.264/AAC MP4 formats using hardware acceleration.
- [ ] **Phase 3: Vibrant Social Glow React 19 Frontend**:
  - Build interactive monthly and weekly calendar views with drag-and-drop rescheduling.
  - Implement live platform preview frames showing exact typography and line-wrap styling.
- [ ] **Phase 4: Low-Memory Rust Background Scheduling Daemon**:
  - Run high-precision Chrono timer checking pending posts every 30 seconds.
  - Execute concurrent multi-network publishing upon scheduled time arrival.
- [ ] **Phase 5: Thread Builder & Tag Suggestion Engine**:
  - Provide 1-click thread splitting for long-form thoughts exceeding 280 characters.
  - Suggest high-engagement hashtags based on post topic.
- [ ] **Phase 6: Native Notifications & Analytics Ticker**:
  - Alert users with Windows desktop notifications upon successful publish or API error.
  - Track impressions and retweet/like counts in post history view.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Memory Footprint**: `< 56 MB` RAM while idling in system tray.
- **Publishing Punctuality**: Scheduled posts dispatched within `< 2 seconds` of target timestamp.
- **Media Transcoding**: 1080p image resized and optimized in `< 60 ms`.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/18-social-media-scheduler/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`18-social-media-scheduler.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
