# Neu laden für Yuvomi · 1.1.0

## Installation

1. Sichere Yuvomi und die bisherigen Moduldateien. Verschiebe einen manuell installierten Ordner `neu-laden` aus dem Modulverzeichnis.
2. Aktiviere im Yuvomi-Add-on die Installation über die Weboberfläche und starte das Add-on neu.
3. Öffne in Yuvomi **Einstellungen → Eigenes Modul hinzufügen** und gib `https://github.com/flybysun/yuvomi-neu-laden` ein.
4. Aktiviere das Modul unter **Aktive Module**. Wiederhole die Aktivierung nach jedem Update.

Öffne auf jedem iPhone die Übersicht. Füge bei Bedarf unter „Übersicht anpassen“ die Kachel „Aktualisierung“ zur mobilen Ansicht hinzu und prüfe die Modulrechte. Platziere sie im sichtbaren Bereich. Als Startansicht empfiehlt sich die Übersicht. „Automatik an“ gilt für das aktuelle Browserprofil und die jeweilige Yuvomi-Adresse, auch nach Kontowechsel. Tippen pausiert die Automatik dort. Der Menüpunkt „Neu laden“ funktioniert weiterhin unabhängig.

## Verhalten
Beim Anzeigen der Kachel startet die Automatik für die laufende Seite. Sie bleibt beim Wechsel innerhalb der Web-App aktiv. Nach einem vollständigen Neuladen oder Direktstart in den Aufgaben muss die Kachel erneut geladen werden. Die Modul-Schnittstelle bietet dafür keinen globalen Start. Beim Aktivieren der App nach mindestens 60 Sekunden im Hintergrund oder nach Rückkehr der Verbindung prüft das Modul online die Modulfreigabe und ruft die aktuelle Ansicht über Yuvomi erneut auf. Das funktioniert in Übersicht, Aufgaben, Belohnungen, Punkteverlauf und Familienfreigaben. Es läuft kein regelmäßiger Abruf. Bei bereits sichtbarer App werden externe Änderungen erst beim nächsten Auslöser übernommen.

