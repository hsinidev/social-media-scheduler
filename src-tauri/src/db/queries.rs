use rusqlite::{Connection, Result};
use serde_json::Value;

pub fn get_scheduled_posts(conn: &Connection) -> Result<Vec<Value>> {
    let mut stmt = conn.prepare(
        "SELECT id, master_content, scheduled_for, status FROM scheduled_posts ORDER BY scheduled_for ASC"
    )?;

    let rows = stmt.query_map([], |row| {
        let id: String = row.get(0)?;
        let content: String = row.get(1)?;
        let sched_for: String = row.get(2)?;
        let status: String = row.get(3)?;

        Ok(serde_json::json!({
            "id": id,
            "content": content,
            "scheduled_for": sched_for,
            "platforms": ["twitter", "linkedin", "bluesky"],
            "media_paths": [],
            "status": status
        }))
    })?;

    let mut result = Vec::new();
    for r in rows {
        if let Ok(val) = r {
            result.push(val);
        }
    }
    Ok(result)
}

pub fn update_post_status(conn: &Connection, post_id: &str, status: &str) -> Result<()> {
    conn.execute(
        "UPDATE scheduled_posts SET status = ?1 WHERE id = ?2",
        [status, post_id],
    )?;
    Ok(())
}
