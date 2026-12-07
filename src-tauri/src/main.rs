// Pas de console sous Windows en version publiée
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::Manager;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .setup(|app| {
            let win = app.get_webview_window("main").expect("fenêtre principale");
            // GNOME (Ubuntu) n'affiche que « Fermer » par défaut : barre de titre avec Réduire, Agrandir, Fermer.
            // Windows et macOS ont déjà ces boutons dans leur barre native.
            #[cfg(target_os = "linux")]
            {
                use gtk::prelude::*;
                let bar = gtk::HeaderBar::new();
                bar.set_title(Some("Massar Note Edit"));
                bar.set_show_close_button(true);
                bar.set_decoration_layout(Some(":minimize,maximize,close"));
                win.gtk_window()?.set_titlebar(Some(&bar));
                bar.show_all();
            }
            win.show()?; // fenêtre créée cachée pour poser la barre avant l'affichage
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("erreur au lancement de Massar Note Edit");
}
