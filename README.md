# Quick Reload for Yuvomi

[For English, scroll down](#english) ↓

## Deutsch

**Neu laden für Yuvomi**

**Familienaufgaben mit Yuvomi** · [Projektübersicht](https://github.com/flybysun/yuvomi-familienfreigaben/blob/main/PROJEKT.md) · [Tageswechsel und Eltern-Push einrichten](https://github.com/flybysun/yuvomi-familienfreigaben/blob/main/TAGESWECHSEL.md)

**Die Einkaufsliste wurde zu Hause ergänzt, aber auf deinem Handy fehlt noch die Milch?** Mit **Neu laden** aktualisierst du Yuvomi direkt im Menü. Das ist besonders praktisch, wenn du Yuvomi vom Home-Bildschirm öffnest und keine Adressleiste mit einem Aktualisieren-Knopf siehst.

### Zwei Wege zum aktuellen Stand

| Wenn du … | Dann … |
| --- | --- |
| gerade im Laden stehst oder eine neue Aufgabe erwartest | tippe im Menü auf **Neu laden**. Die Web-App lädt vollständig neu. |
| nach einer längeren Pause zu deiner Aufgabenliste zurückkehrst | kann die Übersichtskachel die aktuelle Ansicht automatisch neu aufrufen. |
| kurz keinen Empfang hattest | kann die Automatik die unterstützte Ansicht nach der Wiederverbindung aktualisieren. |

### Manuell neu laden

Speichere zuerst offene Änderungen. Tippe dann auf **Neu laden**. Wenn der Browser die vorherige Yuvomi-Seite erkennen kann und das Modul sie unterstützt, kommst du direkt dorthin zurück. Andernfalls landest du bei **Aufgaben**. Bist du offline, kannst du den Vorgang später erneut versuchen.

Der Menüpunkt funktioniert auch ohne Kachel. Er führt einen normalen Seitenaufruf aus und löscht dabei weder den Browser-Cache noch deine Anmeldedaten gezielt.

### Die Automatik einrichten

1. Öffne **Übersicht → Übersicht anpassen** auf dem gewünschten Gerät und füge die Kachel **Aktualisierung** zur verwendeten Ansicht hinzu.
2. Öffne die Übersicht, sodass die Kachel geladen wird. **Automatik an** zeigt den aktiven Zustand. Mit einem Tipp kannst du pausieren und wieder einschalten.
3. Wechsle zu **Aufgaben**, lege Yuvomi für mindestens 60 Sekunden in den Hintergrund und ändere in der Zwischenzeit auf einem anderen Gerät eine Aufgabe. Kehre zur App zurück und prüfe die Liste.

Die Automatik unterstützt **Übersicht, Aufgaben, Belohnungen, Punkteverlauf** und [Familienfreigaben](https://github.com/flybysun/yuvomi-familienfreigaben). Für die Einkaufsliste verwendest du den manuellen Menüpunkt.

**Gut zu wissen**

- Die Automatik startet, sobald die Kachel geladen wurde. Nach einem vollständigen Neuladen oder einem Direktstart in den Aufgaben öffnest du einmal die Übersicht. Am einfachsten nutzt du sie als Startseite.
- Die Einstellung gilt für das Browserprofil und die jeweilige Yuvomi-Adresse. Auf einem gemeinsam genutzten Tablet bleibt sie auch beim Kontowechsel erhalten.
- Es gibt keine laufende Abfrage. Bleibt ein Wanddisplay durchgehend geöffnet, löst eine Änderung auf einem anderen Gerät allein keine Aktualisierung aus.

Das Modul **1.1.0** läuft eigenständig in Yuvomi. Home Assistant und Familienfreigaben sind optional.

### Installation und Updates

1. Als Administrator die Modulinstallation im Yuvomi-Server freischalten. Im Home-Assistant-Add-on heißt der Schalter **Module über die Weboberfläche installieren**. Bei einer eigenen Serverinstallation setze `MODULES_ALLOW_WEB_INSTALL=true`. Starte Yuvomi neu.
2. Öffne **Einstellungen → Eigenes Modul hinzufügen → Von GitHub** und füge diese Adresse ein.

   `https://github.com/flybysun/yuvomi-neu-laden`

3. Klicke auf **Installieren**. Prüfe das Modul unter **Aktive Module**, aktiviere es und kontrolliere die Berechtigungen der Familienmitglieder.

**Schon von Hand installiert?** Sichere zuerst den Ordner `modules/neu-laden` und verschiebe ihn aus dem Modulverzeichnis. Yuvomi überschreibt manuell kopierte Ordner nicht.

**Für ein Update** dieselbe Adresse erneut installieren, den Versionswechsel prüfen und das Modul wieder aktivieren. Installiere nur Code, dem du vertraust. [Yuvomis Anleitung für eigene Module](https://github.com/ulsklyc/yuvomi/blob/main/MODULES.md) erklärt die Berechtigungen und die Installation per ZIP.

---

## English

**Yuvomi Family Tasks** · [Project overview](https://github.com/flybysun/yuvomi-familienfreigaben/blob/main/PROJEKT.md#english) · [Daily Tasks Reload setup](https://github.com/flybysun/yuvomi-familienfreigaben/blob/main/TAGESWECHSEL.md#english)

**Someone added milk to the shopping list at home, but it’s missing on your phone?** Tap **Neu laden** in the Yuvomi menu to reload the entire app. This is especially useful when you launch Yuvomi from your home screen without a browser toolbar.

### Reload manually

Save any changes first. Tap **Neu laden**. If your browser can identify the previous Yuvomi page and the module supports it, you return there. Otherwise, you land on **Aufgaben** (Tasks). If you are offline, try again when connected.

The menu works without the widget. It performs a normal page load and does not explicitly clear your cache or login data.

### Refresh after a break or when reconnecting

1. On the device, open **Übersicht → Übersicht anpassen** (Dashboard → Customize) and add the **Aktualisierung** widget to your view.
2. Open the dashboard to load the widget. **Automatik an** means automatic refresh is active. Tap to pause or resume.
3. Open **Aufgaben** and put Yuvomi in the background for at least 60 seconds. Change a task on another device, then return and check the list.

The widget can refresh supported views when you return or reconnect. These include the dashboard, tasks, rewards, points history and [Family Approvals](https://github.com/flybysun/yuvomi-familienfreigaben/blob/main/README.md#english). Use the menu for the shopping list.

- After a full reload or a direct launch into Tasks, open the dashboard once to start the widget. Setting it as your start page makes this easier.
- The setting applies to the browser profile and Yuvomi address. It persists across account changes on a shared tablet.
- There is no continuous polling. A wall display left open will not refresh just because someone edits a task elsewhere.

Version 1.1.0 runs independently in Yuvomi. Home Assistant and Family Approvals are optional.

### Installation and updates

1. As an administrator, enable **Module über die Weboberfläche installieren** in the Home Assistant add-on or set `MODULES_ALLOW_WEB_INSTALL=true` on a standalone server. Restart Yuvomi.
2. Open **Einstellungen → Eigenes Modul hinzufügen → Von GitHub** (Settings → Add custom module → From GitHub). Paste the repository URL below.

   `https://github.com/flybysun/yuvomi-neu-laden`

3. Choose **Installieren**, review and enable the module under **Aktive Module**, then check family members’ permissions.

**Switching from a manual installation?** Back up `modules/neu-laden` and move it outside the modules directory first. Yuvomi preserves manually copied folders.

To update, install from the same URL again, verify the version and re-enable the module. Only install code you trust. See [Yuvomi’s module guide](https://github.com/ulsklyc/yuvomi/blob/main/MODULES.md) for permissions and ZIP installation.

[Zurück zum deutschen Text](#deutsch) ↑
