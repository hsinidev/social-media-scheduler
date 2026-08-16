pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS social_accounts (
    id TEXT PRIMARY KEY,
    platform TEXT CHECK(platform IN ('twitter', 'linkedin', 'instagram', 'bluesky', 'mastodon')) NOT NULL,
    account_handle TEXT NOT NULL,
    display_name TEXT NOT NULL,
    avatar_url TEXT,
    encrypted_oauth_tokens TEXT NOT NULL,
    token_expires_at DATETIME,
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS scheduled_posts (
    id TEXT PRIMARY KEY,
    master_content TEXT NOT NULL,
    custom_overrides_json TEXT,
    scheduled_for DATETIME NOT NULL,
    status TEXT CHECK(status IN ('draft', 'scheduled', 'publishing', 'published', 'failed')) DEFAULT 'scheduled',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS post_targets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id TEXT NOT NULL REFERENCES scheduled_posts(id) ON DELETE CASCADE,
    account_id TEXT NOT NULL REFERENCES social_accounts(id) ON DELETE CASCADE,
    external_post_id TEXT,
    external_post_url TEXT,
    publish_status TEXT CHECK(publish_status IN ('pending', 'published', 'failed')) DEFAULT 'pending',
    error_message TEXT,
    published_at DATETIME
);

CREATE TABLE IF NOT EXISTS media_attachments (
    id TEXT PRIMARY KEY,
    post_id TEXT NOT NULL REFERENCES scheduled_posts(id) ON DELETE CASCADE,
    file_path TEXT NOT NULL,
    media_type TEXT CHECK(media_type IN ('image', 'video', 'gif')) NOT NULL,
    width INTEGER,
    height INTEGER,
    file_size_bytes INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_posts_schedule ON scheduled_posts(scheduled_for, status);
"#;
