# 🪵 Changelog: Sternschnuppen-Himmel

## v0.2.0 (Open-Source-Vorbereitung – 25.05.2026)

### 🧼 Bereinigung & Open-Source
- **.gitignore:** `.env`, `_system`, `docs/logs/` werden ignoriert
- **.env.example:** Öffentliche Vorlage mit Platzhalter-Port 8080
- **README.md:** Deutsche Anleitung mit Quickstart, Features und Projektstruktur
- **IP-Zensur:** Alle internen IPs und absoluten Pfade aus `docs/architecture.md` entfernt
- **Zensur-Scan:** Vollständiger grep-Scan bestanden – keine sensiblen Daten mehr in quelloffenen Dateien
- **Logbuch 002:** Open-Source-Vorbereitung dokumentiert

## v0.1.0 (Initiale Version – 25.05.2026)

### 🚀 Features
- **Statischer Sternenhimmel:** 3-Layer-System mit box-shadow-Sternen (ca. 110 Sterne gesamt)
  - Layer 1: 40 helle, große Sterne (nah)
  - Layer 2: 36 mittlere Sterne
  - Layer 3: 35 kleine, schwache Sterne (weit entfernt)
  - Funkel-Animation (@keyframes twinkle) mit versetzten Verzögerungen
- **Sternschnuppen-Spawner:** Zufallsgesteuerter Timer (3–12 Sekunden)
  - Zufällige Startposition, Flugwinkel, Schweiflänge und -geschwindigkeit
  - Automatischer DOM-Cleanup nach der Animation
- **Responsivität:** Vollbild auf Smartphone, Tablet und Desktop
- **Safe-Area-Support:** iPhone-Notch-kompatibel
- **Gzip-Kompression:** Aktiviert via Nginx-Konfiguration

### 🐳 Infrastruktur
- Docker-Container: `nginx:alpine` auf Port 8081
- Read-only Volume-Mount für Sicherheit
- Docker Compose Single-Service-Stack

### 📦 Dateiverzeichnis
- `docker-compose.yml`, `nginx.conf`, `.env`
- `src/index.html`, `src/style.css`, `src/script.js`
- `docs/architecture.md`, `docs/logs/logbuch_001_initialisierung.md`