# 🏗️ Architektur-Akte: Sternschnuppen-Himmel

**Stand:** 25.05.2026
**Status:** Finalisiert (Phase 0.5 abgeschlossen)

---

## 1. 🎯 Projektziel

Entwicklung einer kleinen, performanten Web-Applikation, die in einem Docker-Container läuft und einen animierten Sternenhimmel mit zufallsgesteuerten Sternschnuppen darstellt.

---

## 2. 🧱 Tech-Stack (Fixiert – keine Änderung ohne Rücksprache)

| Schicht | Technologie | Version | Begründung |
|:---|:---|:---|:---|
| **Server** | Nginx (Alpine) | latest | Extrem schlank (~5 MB), optimiert für statische Dateien |
| **Orchestrierung** | Docker Compose | v3.8 | Ein-Service-Stack, einfaches Port-Mapping |
| **Markup** | HTML5 | – | Semantisches Grundgerüst, kein Framework |
| **Optik** | CSS3 | – | `@keyframes`, `transform`, `opacity` – hardwarebeschleunigt |
| **Logik** | Vanilla JavaScript | ES6+ | Leichtgewichtig, keine Abhängigkeiten |

---

## 3. 📂 Ordnerstruktur

```
sternschnuppen-himmel/
├── .env                          # Port-Konfiguration
├── docker-compose.yml            # Nginx-Container-Definition
├── nginx.conf                    # Nginx-Server-Konfiguration
├── src/                          # Web-Root (heilig – Regel 6)
│   ├── index.html                # HTML-Grundgerüst
│   ├── style.css                 # Sternenhimmel & Animationen
│   └── script.js                 # Zufalls-Timer & Sternschnuppen-Spawner
├── docs/
│   ├── architecture.md           # Diese Datei (Bauplan)
│   ├── plans/                    # Umsetzungs-Spickzettel
│   ├── logs/                     # Logbücher (nach LOGBUCH_TEMPLATE.md)
│   └── changelogs/               # Changelog (nach changelog_template.md)
└── _system              # Globaler Symlink (optional – siehe .gitignore)
```

---

## 4. 🎯 Kern-Features (Scope – Must-Have)

### 4.1 Statischer Sternenhimmel
- **UI:** Vollbild-Hintergrund (`body`), Farbe `#0a0e1a` (tiefes Dunkelblau).
- **Sterne:** 80–120 zufällig positionierte, weiße Punkte mit leichtem Pulsieren (`@keyframes twinkle`).
- **Realisierung:** CSS `box-shadow` auf einem Pseudoelement oder via 3 fixierte `<div>`-Layer mit unterschiedlichen Verzögerungen – **kein JavaScript** für die Darstellung.

### 4.2 Sternschnuppen-Spawner
- **Intervall:** Zufällig zwischen 3.000 und 12.000 Millisekunden.
- **Erzeugung:** JavaScript erzeugt ein `<div class="shooting-star">` im DOM.
- **Position:** Startpunkt zufällig im oberen Bereich des Viewports.
- **Flugbahn:** Diagonal von oben-links nach unten-rechts mit Schweif.
- **Lebensdauer:** Nach Ende der CSS-Animation (~0.6–1.4s) wird das Element automatisch entfernt.

### 4.3 Responsivität (Regel 3)
- Funktioniert auf Smartphone (320px), Tablet (768px) und Desktop (1920px+).
- Die Sternschnuppen-Geschwindigkeit skaliert nicht mit der Viewport-Größe.

### 4.4 Verbot nativer Dialoge (Regel 10/13)
- `window.alert()`, `window.confirm()`, `window.prompt()` sind **verboten**.

---

## 5. 🧮 Mathematische Logik (Kern-Algorithmus)

```
@logic – STEUERUNG: Sternschnuppen-Zufallsgenerator

START:
  Initiale Verzögerung: 3.000 ms

SCHLEIFE (setTimeout):
  1. Wartezeit = Math.floor(Math.random() * 9000) + 3000  // 3000–12000 ms
  2. Erzeuge Sternschnuppen-Element:
     - startX = Math.random() * 75        // 0%–75% von links
     - startY = Math.random() * 25        // 0%–25% von oben
     - angle  = Math.random() * 30 + 20   // 20°–50° Neigung
     - length = Math.random() * 90 + 60   // 60–150 px Schweiflänge
     - speed  = Math.random() * 800 + 600 // 600–1400 ms Flugdauer
  3. Setze CSS-Variablen (--x, --y, --angle, --length, --duration)
  4. Füge Element ins DOM ein
  5. Entferne Element nach speed ms aus dem DOM
  6. Wiederhole ab Schritt 1
```

---

## 6. ⛓️ Datenfluss

```
User öffnet Browser → http://localhost:${HOST_PORT}
        │
        ▼
Nginx (Container) → serviert src/index.html
        │
        ▼
HTML geladen → CSS baut statischen Sternenhimmel auf
        │
        ▼
script.js startet → setInterval/setTimeout-Schleife
        │
        ▼
Alle X Sekunden: Neues <div class="shooting-star"> im DOM
        │
        ▼
CSS @keyframes animiert die Sternschnuppe über den Bildschirm
        │
        ▼
Nach Animationsende: Element wird aus DOM entfernt (cleanup)
```

---

## 7. 🐳 Docker-Architektur

- **Image:** `nginx:alpine` (offiziell, extrem klein)
- **Port-Mapping:** Host ${HOST_PORT} → Container 80
- **Volume:** `./src:/usr/share/nginx/html:ro` (read-only, aus Sicherheit)
- **Volume:** `./nginx.conf:/etc/nginx/conf.d/default.conf:ro`
- **Restart-Policy:** `unless-stopped`

---

## 8. 📏 Eingehaltene Regeln

| Regel | Status | Umsetzung |
|:---|:---:|:---|
| Datei-Größen-Limit (max. 400 Zeilen) | ✅ | Jede Datei bleibt unter 150 Zeilen |
| Duale Dokumentation (DE + KI-Tags) | ✅ | Deutsche Kommentare + @logic, @ui-render, @state-change |
| KISS-Prinzip | ✅ | Schlanke Dateien, minimale Abhängigkeiten |
| Responsivität | ✅ | Vollbild, mobile-first |
| Safe-Areas | ✅ | `env(safe-area-inset-*)` in CSS |
| Touch-Targets (44x44px) | ✅ | (Keine Buttons nötig – reine Anzeige) |
| Verbot native Dialoge | ✅ | Nicht verwendet |
| Docker-Isolation | ✅ | Compose nur im Projekt-Root, kein `system prune` |
| Web-Root-Schutz | ✅ | Alle Assets in `src/`, keine relativen `../`-Pfade |
| Symlink statt Kopie | ✅ | `_system`-Link auf Global-System |