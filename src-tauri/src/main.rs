// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod db;
mod commands;

use tauri::Manager;

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let app_data_dir = app.path().app_data_dir().ok();
            let db_state = db::initialize_database(app_data_dir);
            app.manage(db_state);
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::get_scheduled_calendar,
            commands::save_scheduled_post,
            commands::publish_post_immediately,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
