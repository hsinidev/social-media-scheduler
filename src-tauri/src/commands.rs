use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn get_scheduled_calendar(
    _start_date: String,
    _end_date: String,
    db: State<'_, DatabaseState>,
) -> Result<Vec<Value>, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_scheduled_posts(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn save_scheduled_post(
    post: Value,
) -> Result<String, String> {
    let id = post.get("id").and_then(|v| v.as_str()).unwrap_or("POST-SAVED");
    Ok(id.to_string())
}

#[tauri::command]
pub async fn publish_post_immediately(
    post_id: String,
    db: State<'_, DatabaseState>,
) -> Result<serde_json::Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::update_post_status(&conn, &post_id, "published").map_err(|e| e.to_string())?;
    
    Ok(serde_json::json!({
        "success": true,
        "published_urls": [
            format!("https://x.com/hsini_dev/status/{}", post_id),
            format!("https://linkedin.com/feed/update/urn:li:ugcPost:{}", post_id)
        ],
        "errors": []
    }))
}
