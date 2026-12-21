# Einsatz am Rhein

Kindgerechtes Browser-Spiel mit zwei Einsätzen: Edelstein-Diebstahl auf dem Rhein (Kamerabilder, Einsatzkräfte und Verfolgung) sowie Bombenalarm (fiktive Absperrung, Evakuierung, Suchroboter und automatischer Spezialteam-Einsatz).

- Alle elf Einsatzkräfte sind einzeln und wiederholt alarmierbar.
- Steuerung per Maus, Touch oder Pfeiltasten; Ton optional (deutsche Browser-Sprachausgabe, synthetisches Martinshorn).
- Statische HTML5-Canvas-Webapp ohne externe Abhängigkeiten, Backend oder personenbezogene Daten.
- Die Szenen und Abstände sind reine Spielfiktion, keine realen Einsatzanleitungen.

## Lokal starten
`index.html` in einem aktuellen Browser öffnen. Alternativ: `python3 -m http.server 8000`.

## Test
`node test.cjs` prüft die Ablaufsteuerung beider Einsätze mit DOM- und Canvas-Mocks.

## GitHub Pages
Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save.
