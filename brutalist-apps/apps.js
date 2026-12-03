/* Visible names live in i18n.js (appBooks, appCalculator, ...).
 * ids are the current slugs and match assets/apps/<id>.svg and #hashes.
 * Old hashes still resolve: alarms/alarm, explorer, launcher, note, player,
 * reader, and the previous slugs book-reader, file-manager, game-launcher,
 * music-player.
 */
window.BRUTALIST_APPS = [
  { id: "books", nameKey: "appBooks", name: "BOOKS" },
  { id: "calculator", nameKey: "appCalculator", name: "CALCULATOR" },
  { id: "calendar", nameKey: "appCalendar", name: "CALENDAR" },
  { id: "camera", nameKey: "appCamera", name: "CAMERA" },
  { id: "clock", nameKey: "appClock", name: "CLOCK" },
  { id: "files", nameKey: "appFiles", name: "FILES" },
  { id: "gallery", nameKey: "appGallery", name: "GALLERY" },
  { id: "games", nameKey: "appGames", name: "GAMES" },
  { id: "home", nameKey: "appHome", name: "HOME" },
  { id: "keyboard", nameKey: "appKeyboard", name: "KEYBOARD" },
  { id: "music", nameKey: "appMusic", name: "MUSIC" },
  { id: "notes", nameKey: "appNotes", name: "NOTES" },
  { id: "paint", nameKey: "appPaint", name: "PAINT" },
  { id: "recorder", nameKey: "appRecorder", name: "RECORDER" },
  { id: "cinema", nameKey: "appCinema", name: "CINEMA", comingSoon: true },
  { id: "maps", nameKey: "appMaps", name: "MAPS", comingSoon: true },
];
