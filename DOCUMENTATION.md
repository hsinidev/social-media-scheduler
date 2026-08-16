# Comprehensive User Guide & Technical Manual: Cross-Platform Social Media Scheduler (`Vibrant Social Glow`)

Welcome to the comprehensive documentation manual for **Vibrant Social Glow** (Multi-Account Social Media Publishing, Smart Queue Timelines, Platform Character Limit Linters, and Media Aspect Ratio Validation Workstation).

---

## 1. Executive Overview & Problem Solved

Managing daily social media distribution across Twitter/X, LinkedIn, Threads, BlueSky, Facebook, and Instagram requires handling varying character count limits, diverse media aspect ratios, hashtag placement rules, and peak engagement time zones.

**Vibrant Social Glow** unifies social publishing with:
1. **Multi-Platform Visual Composer**: Simultaneous composition with live side-by-side platform previews.
2. **Platform Character Limit & Media Linters**: Enforces strict constraints (280 chars for X, 3,000 for LinkedIn, 500 for Threads) with automatic thread splitting.
3. **Smart Time-Slot Queue & Optimal Engagement Predictor**: Automatically slots posts into peak engagement windows.
4. **Media Transcoding & Aspect Ratio Validator**: Ensures images and videos meet exact platform specifications (16:9 for X, 4:5 for LinkedIn, 1:1 or 9:16 for Instagram).

---

## 2. System Architecture & Dispatch Pipeline

```mermaid
graph TD
    A["Draft Post (Text + Media)"] --> B["Platform Constraint Linter & Thread Splitter"]
    B --> C["Media Transcoder & Aspect Ratio Normalizer"]
    C --> D["Time-Slot Scheduler Queue (SQLite WAL)"]
    D --> E["Native Background Dispatch Daemon"]
    E --> F["Platform APIs (X, LinkedIn, Threads, BlueSky)"]
    F --> G["React 19 Tri-Zone Social Publisher Console"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  VIBRANT SOCIAL GLOW v2.0  [🟢 5 Accounts Connected] [📅 Scheduled: 28] [🔥 Best Slot: 02:30PM]|
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: QUEUE CALENDAR| ZONE 2: MULTI-PLATFORM COMPOSER     |  ZONE 3: PLATFORM PREVIEWS      |
|                      |                                       |                                 |
|  📅 [Weekly Calendar]|  [Multi-Channel Post Draft]           |  [🐦 Twitter/X Live Preview]    |
|  • Mon 09:00 AM (X)  |  "Launching our open-source agent...  |  "Launching our open-source     |
|  • Mon 02:30 PM (In) |                                       |   agent..." [240/280 chars ✅]  |
|  • Tue 11:00 AM (All)|  Platform Toggles:                    |                                 |
|                      |  [✔️ Twitter/X] [✔️ LinkedIn]          |  [💼 LinkedIn Live Preview]     |
|  📁 [Connected]      |  [✔️ Threads]   [✔️ BlueSky]           |  "Launching our open-source     |
|  • @tech_founder (X) |                                       |   agent..." [Rich formatting ✅]|
|  • /in/alex-dev (In) |  [ Attached Media: banner_16x9.png ]  |                                 |
|                      |                                       |  [⚡ 1-Click Schedule Next Slot]|
|  [➕ Connect Account]|  [ Auto Thread Split ] [ AI Tone Polish| [ 🚀 Publish Instantly ]       |
+----------------------+---------------------------------------+---------------------------------+
```

---

## 4. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS social_accounts (
    id TEXT PRIMARY KEY,
    platform TEXT NOT NULL, -- 'twitter', 'linkedin', 'threads', 'bluesky'
    account_handle TEXT NOT NULL,
    access_token_enc TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS scheduled_posts (
    id TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    media_paths_json TEXT,
    target_platforms_json TEXT NOT NULL,
    scheduled_timestamp DATETIME NOT NULL,
    status TEXT NOT NULL DEFAULT 'queued', -- 'queued', 'published', 'failed'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `get_scheduled_timeline`| `{ start_date: String, end_date: String }` | `Vec<ScheduledPost>` |
| `schedule_new_post` | `{ post_payload: PostDraft }` | `ScheduledPost` |
| `publish_post_now` | `{ post_id: String }` | `PublishResult` |
| `validate_post_constraints`| `{ content: String, platforms: Vec<String> }` | `ConstraintCheckResult` |
