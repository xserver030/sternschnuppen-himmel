# Sternschnuppen-Himmel ✨

Eine kleine, performante Web-Applikation mit animiertem Sternenhimmel und zufallsgesteuerten Sternschnuppen.

![Sternenhimmel-Vorschau](docs/preview.png)

## 🚀 Quickstart

**Voraussetzung:** Docker und Docker Compose müssen installiert sein.

```bash
# 1. Umgebung konfigurieren
cp .env.example .env
# Optional: Port in der .env anpassen (Standard: 8080)

# 2. Container starten
docker compose up -d

# 3. Im Browser öffnen
# → http://localhost:8080
```

## 🧩 Features

- **Statischer 3D-Sternenhimmel** – Drei Layer mit über 100 Sternen, realisiert mit CSS `box-shadow`
- **Realistische Sternschnuppen** – Alle 3–12 Sekunden (zufallsgesteuert) fliegt eine Sternschnuppe über den Bildschirm
- **Leichtgewichtig** – Nginx Alpine (~5 MB), Vanilla JavaScript, kein Framework, kein Build-Step
- **Responsiv** – Vollbild auf Smartphone, Tablet und Desktop
- **Hardwarebeschleunigt** – CSS-Animationen über `transform` und `opacity`

## 🛠️ Technologie-Stack

| Schicht | Technologie |
|:---|:---|
| **Server** | Nginx (Alpine) |
| **Orchestrierung** | Docker Compose |
| **Markup** | HTML5 |
| **Optik** | CSS3 (`@keyframes`, `box-shadow`) |
| **Logik** | Vanilla JavaScript (ES6+) |

## 📁 Projektstruktur

```
sternschnuppen-himmel/
├── .env.example          # Vorlage für die Umgebungsvariablen
├── docker-compose.yml    # Nginx-Container-Definition
├── nginx.conf            # Nginx-Server-Konfiguration
├── src/                  # Web-Root
│   ├── index.html        # HTML-Grundgerüst
│   ├── style.css         # Sternenhimmel & Animationen
│   └── script.js         # Zufalls-Timer & Sternschnuppen-Spawner
└── docs/
    ├── architecture.md   # Bauplan
    └── changelogs/       # Versionshistorie
```

## ⚙️ Konfiguration

Erstelle eine `.env`-Datei (oder kopiere `.env.example`):

```ini
HOST_PORT=8080
```

Über `HOST_PORT` wird der Port gesteuert, auf dem die Applikation erreichbar ist.

## 🔧 Entwicklung

```bash
# Logs des Containers anzeigen
docker compose logs -f

# Container stoppen
docker compose down

# Container neu starten (nach Code-Änderungen)
docker compose restart
```

**Hinweis:** Nach Änderungen an Dateien in `src/` genügt ein `docker compose restart`. Der Nginx-Container liefert Live-Updates aus, da das Verzeichnis als Volume gemountet ist.

## 🧹 Lizenz

Dieses Projekt ist Open Source und steht unter der [MIT-Lizenz](LICENSE).

---

*Teil der Homelab-Coder-Reihe – Mitternachts-Entertainment für den Dev-Server.*