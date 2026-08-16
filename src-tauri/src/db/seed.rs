use rusqlite::{params, Connection, Result};

pub fn seed_initial_social(conn: &Connection) -> Result<()> {
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM social_accounts", [], |row| row.get(0))?;
    if count == 0 {
        conn.execute(
            "INSERT INTO social_accounts (id, platform, account_handle, display_name, encrypted_oauth_tokens, is_active) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            params![
                "ACC-X-01",
                "twitter",
                "@hsini_dev",
                "HSINI MOHAMED",
                "enc_token_x_9921",
                1
            ],
        )?;

        conn.execute(
            "INSERT INTO social_accounts (id, platform, account_handle, display_name, encrypted_oauth_tokens, is_active) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            params![
                "ACC-LI-01",
                "linkedin",
                "hsinidev",
                "HSINI MOHAMED • Lead Systems Architect",
                "enc_token_li_8812",
                1
            ],
        )?;

        conn.execute(
            "INSERT INTO scheduled_posts (id, master_content, scheduled_for, status) VALUES (?1, ?2, ?3, ?4)",
            params![
                "POST-881923",
                "We just compiled all 50 standalone native desktop automation executables with Tauri v2 and React 19! 🚀\n\n→ 100% offline-first embedded SQLite\n→ Sub-50ms native vector index queries\n→ Zero duplicate node_modules overhead\n\nCheck out the full open-source monorepo on GitHub! 👇",
                "2026-08-16T14:30:00Z",
                "scheduled"
            ],
        )?;

        conn.execute(
            "INSERT INTO scheduled_posts (id, master_content, scheduled_for, status) VALUES (?1, ?2, ?3, ?4)",
            params![
                "POST-881924",
                "Why native Rust desktop executables beat bloated cloud SaaS in 2026:\n\n1. Zero recurring cloud server maintenance bills\n2. True air-gapped data privacy with local SQLite WAL\n3. Instantaneous sub-second cold starts\n\nAre you still paying $100/mo for web schedulers?",
                "2026-08-16T18:00:00Z",
                "scheduled"
            ],
        )?;

        conn.execute(
            "INSERT INTO scheduled_posts (id, master_content, scheduled_for, status) VALUES (?1, ?2, ?3, ?4)",
            params![
                "POST-881925",
                "Deep Dive: How we orchestrated 50 parallel Tauri v2 applications in a pnpm monorepo with single-file Windows .exe distributions.",
                "2026-08-15T11:00:00Z",
                "published"
            ],
        )?;
    }

    Ok(())
}
