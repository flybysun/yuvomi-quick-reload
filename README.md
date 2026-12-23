# Neu laden für Yuvomi

**Familienaufgaben mit Yuvomi** · [Projektübersicht](https://github.com/flybysun/yuvomi-familienfreigaben/blob/main/PROJEKT.md) · [Tageswechsel und Eltern-Push einrichten](https://github.com/flybysun/yuvomi-familienfreigaben/blob/main/TAGESWECHSEL.md)

**Die Einkaufsliste wurde zu Hause ergänzt, aber auf deinem Handy fehlt noch die Milch?** Mit **Neu laden** aktualisierst du Yuvomi direkt im Menü. Das ist besonders praktisch, wenn du Yuvomi vom Home-Bildschirm öffnest und keine Adressleiste mit einem Aktualisieren-Knopf siehst.

## Zwei Wege zum aktuellen Stand

| Wenn du … | Dann … |
| --- | --- |
| gerade im Laden stehst oder eine neue Aufgabe erwartest | tippe im Menü auf **Neu laden**. Die Web-App lädt vollständig neu. |
| nach einer längeren Pause zu deiner Aufgabenliste zurückkehrst | kann die Übersichtskachel die aktuelle Ansicht automatisch neu aufrufen. |
| kurz keinen Empfang hattest | kann die Automatik die unterstützte Ansicht nach der Wiederverbindung aktualisieren. |

## Manuell neu laden

Speichere zuerst offene Änderungen. Tippe dann auf **Neu laden**. Wenn der Browser die vorherige Yuvomi-Seite erkennen kann und das Modul sie unterstützt, kommst du direkt dorthin zurück. Andernfalls landest du bei **Aufgaben**. Bist du offline, kannst du den Vorgang später erneut versuchen.

Der Menüpunkt funktioniert auch ohne Kachel. Er führt einen normalen Seitenaufruf aus und löscht dabei weder den Browser-Cache noch deine Anmeldedaten gezielt.

## Die Automatik einrichten

1. Öffne **Übersicht → Übersicht anpassen** auf dem gewünschten Gerät und füge die Kachel **Aktualisierung** zur verwendeten Ansicht hinzu.
2. Öffne die Übersicht, sodass die Kachel geladen wird. **Automatik an** zeigt den aktiven Zustand. Mit einem Tipp kannst du pausieren und wieder einschalten.
3. Wechsle zu **Aufgaben**, lege Yuvomi für mindestens 60 Sekunden in den Hintergrund und ändere in der Zwischenzeit auf einem anderen Gerät eine Aufgabe. Kehre zur App zurück und prüfe die Liste.

Die Automatik unterstützt **Übersicht, Aufgaben, Belohnungen, Punkteverlauf** und [Familienfreigaben](https://github.com/flybysun/yuvomi-familienfreigaben). Für die Einkaufsliste verwendest du den manuellen Menüpunkt.

**Gut zu wissen**

- Die Automatik startet, sobald die Kachel geladen wurde. Nach einem vollständigen Neuladen oder einem Direktstart in den Aufgaben öffnest du einmal die Übersicht. Am einfachsten nutzt du sie als Startseite.
- Die Einstellung gilt für das Browserprofil und die jeweilige Yuvomi-Adresse. Auf einem gemeinsam genutzten Tablet bleibt sie auch beim Kontowechsel erhalten.
- Es gibt keine laufende Abfrage. Bleibt ein Wanddisplay durchgehend geöffnet, löst eine Änderung auf einem anderen Gerät allein keine Aktualisierung aus.

Das Modul **1.1.0** läuft eigenständig in Yuvomi. Home Assistant und Familienfreigaben sind optional.

## Installation und Updates

1. Als Administrator die Modulinstallation im Yuvomi-Server freischalten. Im Home-Assistant-Add-on heißt der Schalter **Module über die Weboberfläche installieren**. Bei einer eigenen Serverinstallation setze `MODULES_ALLOW_WEB_INSTALL=true`. Starte Yuvomi neu.
2. Öffne **Einstellungen → Eigenes Modul hinzufügen → Von GitHub** und füge diese Adresse ein.

   `https://github.com/flybysun/yuvomi-neu-laden`

3. Klicke auf **Installieren**. Prüfe das Modul unter **Aktive Module**, aktiviere es und kontrolliere die Berechtigungen der Familienmitglieder.

**Schon von Hand installiert?** Sichere zuerst den Ordner `modules/neu-laden` und verschiebe ihn aus dem Modulverzeichnis. Yuvomi überschreibt manuell kopierte Ordner nicht.

**Für ein Update** dieselbe Adresse erneut installieren, den Versionswechsel prüfen und das Modul wieder aktivieren. Installiere nur Code, dem du vertraust. [Yuvomis Anleitung für eigene Module](https://github.com/ulsklyc/yuvomi/blob/main/MODULES.md) erklärt die Berechtigungen und die Installation per ZIP.
