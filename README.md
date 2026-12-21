# Einsatz am Rhein

Kindgerechtes Browser-Spiel mit vier Einsätzen: Edelstein-Diebstahl auf dem Rhein (Kamerabilder, Einsatzkräfte und Verfolgung) Bombenalarm (fiktive Absperrung, Evakuierung, Suchroboter und automatischer Spezialteam-Einsatz), Bankraub (Kamerabilder, Ermittlungen, Rückgabe des Geldes) und Hausüberfall (Haus finden, Familie betreuen, gestohlene Tasche finden).

- Alle elf Einsatzkräfte sind einzeln und wiederholt alarmierbar.
- Steuerung per Maus, Touch oder Pfeiltasten; Ton optional (deutsche Browser-Sprachausgabe, synthetisches Martinshorn).
- Statische HTML5-Canvas-Webapp ohne externe Abhängigkeiten, Backend oder personenbezogene Daten.
- Die Szenen und Abstände sind reine Spielfiktion, keine realen Einsatzanleitungen.

## Lokal starten
`index.html` in einem aktuellen Browser öffnen. Alternativ: `python3 -m http.server 8000`.

## Test
`node test.cjs` prüft die Ablaufsteuerung aller vier Einsätze mit DOM- und Canvas-Mocks.

## GitHub Pages
Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save.
