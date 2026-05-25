/*
 * @logic – SCRIPT.JS: Sternschnuppen-Zufallsgenerator
 * ZWECK: Startet einen rekursiven setTimeout-Timer, der in
 * zufälligen Abständen (3–12 Sekunden) eine neue Sternschnuppe
 * ins DOM einfügt und nach der Animation wieder entfernt.
 *
 * Einhaltung Regel 10/13: KEINE window.alert, confirm, prompt!
 * Einhaltung Regel 8: Boy-Scout – KI-Tags + deutsche Kommentare.
 */

(function () {
    "use strict";

    /* ----------------------------------------------------------
       @state-change – DOM-Referenz: Container für Sternschnuppen
       ZWECK: Wird initial gecached, damit wir nicht jedes Mal
       neu im DOM suchen müssen.
       ---------------------------------------------------------- */
    const container = document.getElementById("shooting-stars-container");

    /* ----------------------------------------------------------
       @logic – Zufallszahl im Bereich [min, max] (inklusive)
       ZWECK: Wird für Timer, Position, Winkel, Länge und
       Geschwindigkeit der Sternschnuppen verwendet.
       ---------------------------------------------------------- */
    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /* ----------------------------------------------------------
       @logic – Zufallszahl mit einer Nachkommastelle (Float)
       ZWECK: Für feinere Abstufungen bei Positionen (%).
       ---------------------------------------------------------- */
    function getRandomFloat(min, max, decimals) {
        const val = Math.random() * (max - min) + min;
        const factor = Math.pow(10, decimals);
        return Math.round(val * factor) / factor;
    }

    /* ----------------------------------------------------------
       @ui-render – Erzeugt eine einzelne Sternschnuppe im DOM
       ZWECK: Baut ein <div class="shooting-star"> mit CSS-Variablen
       für die Flugbahn und entfernt es nach der Animation.
       ---------------------------------------------------------- */
    function spawnShootingStar() {
        /* @logic – Generiere zufällige Flug-Parameter */
        const startX = getRandomFloat(5, 80, 1);       // 5%–80% von links
        const startY = getRandomFloat(5, 30, 1);       // 5%–30% von oben
        const angle  = getRandomInt(20, 50);            // 20°–50° Neigung
        const length = getRandomInt(60, 150);           // 60–150px Schweif
        const speed  = getRandomInt(600, 1400);         // 600–1400ms Flugdauer

        /* @ui-render – Erzeuge das DOM-Element */
        const star = document.createElement("div");
        star.className = "shooting-star";

        /* @logic – Setze CSS-Variablen für die Animation */
        star.style.setProperty("--start-x", startX);
        star.style.setProperty("--start-y", startY);
        star.style.setProperty("--angle", angle);
        star.style.setProperty("--length", length);
        star.style.setProperty("--duration", speed + "ms");

        /* @ui-render – Füge die Sternschnuppe dem Container hinzu */
        container.appendChild(star);

        /* @state-change – Nach der Animation: Element sauber entfernen
           ZWECK: Vermeidet DOM-Müll und Speicherlecks. */
        const cleanup = function () {
            if (star.parentNode) {
                star.parentNode.removeChild(star);
            }
        };

        /* @logic – Fallback: Falls das animationend-Event nicht feuert,
           entfernen wir das Element nach speed + 100ms Puffer. */
        star.addEventListener("animationend", cleanup);
        setTimeout(cleanup, speed + 100);
    }

    /* ----------------------------------------------------------
       @logic – Rekursive Timer-Schleife
       ZWECK: Startet eine neue Sternschnuppe und plant die
       nächste in 3–12 Sekunden. Rekursion via setTimeout
       (kein setInterval), damit die Verzögerung wirklich
       jedes Mal neu berechnet wird.
       ---------------------------------------------------------- */
    function scheduleNext() {
        const delay = getRandomInt(3000, 12000); // 3.000–12.000 ms
        setTimeout(function () {
            spawnShootingStar();  // @state-change – Neue Sternschnuppe
            scheduleNext();       // @logic – Nächsten Durchlauf planen
        }, delay);
    }

    /* ----------------------------------------------------------
       @logic – Start: Erste Sternschnuppe nach 3 Sekunden
       ZWECK: Der Himmel soll sich erst kurz eingependelt haben,
       bevor die erste Sternschnuppe erscheint.
       ---------------------------------------------------------- */
    setTimeout(function () {
        spawnShootingStar(); // Erste Sternschnuppe
        scheduleNext();      // Danach endlose Schleife
    }, 3000);
})();