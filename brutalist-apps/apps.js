/* Visible names live in i18n.js (appClock, appCalendar, ...).
 * ids are the current slugs and match assets/apps/<id>.svg and #hashes.
 * Old hashes still resolve: alarms/alarm, explorer, launcher, notes, player, reader.
 */
window.BRUTALIST_APPS = [
  { id: "clock", nameKey: "appClock", name: "CLOCK" },
  { id: "calendar", nameKey: "appCalendar", name: "CALENDAR" },
  { id: "calculator", nameKey: "appCalculator", name: "CALCULATOR" },
  { id: "camera", nameKey: "appCamera", name: "CAMERA" },
  { id: "file-manager", nameKey: "appFileManager", name: "FILE MANAGER" },
  { id: "gallery", nameKey: "appGallery", name: "GALLERY" },
  { id: "home", nameKey: "appHome", name: "HOME" },
  { id: "keyboard", nameKey: "appKeyboard", name: "KEYBOARD" },
  { id: "game-launcher", nameKey: "appGameLauncher", name: "GAME LAUNCHER" },
  { id: "note", nameKey: "appNote", name: "NOTE" },
  { id: "paint", nameKey: "appPaint", name: "PAINT" },
  { id: "music-player", nameKey: "appMusicPlayer", name: "MUSIC PLAYER" },
  { id: "book-reader", nameKey: "appBookReader", name: "BOOK READER" },
  { id: "recorder", nameKey: "appRecorder", name: "RECORDER" },
  { id: "cinema", nameKey: "appCinema", name: "CINEMA", comingSoon: true },
  { id: "maps", nameKey: "appMaps", name: "MAPS", comingSoon: true },
];

