import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.2:1',
  releaseNotes: {
    en_US:
      'Bazarr can now add subtitles to libraries kept on StartOS shared volumes. Every volume you give Bazarr access to is mounted at /mnt/volumes under its name, the same path Sonarr and Radarr use, so no path mapping is needed. Requires StartOS 0.4.3 or later.',
    es_ES:
      'Bazarr ahora puede añadir subtítulos a bibliotecas guardadas en volúmenes compartidos de StartOS. Cada volumen al que dé acceso a Bazarr se monta en /mnt/volumes con su nombre, la misma ruta que usan Sonarr y Radarr, por lo que no hace falta ninguna asignación de rutas. Requiere StartOS 0.4.3 o posterior.',
    de_DE:
      'Bazarr kann jetzt Untertitel zu Bibliotheken hinzufügen, die auf geteilten StartOS-Volumes liegen. Jedes Volume, auf das Sie Bazarr Zugriff geben, wird unter /mnt/volumes mit seinem Namen eingebunden, demselben Pfad, den Sonarr und Radarr verwenden, sodass keine Pfadzuordnung nötig ist. Erfordert StartOS 0.4.3 oder neuer.',
    pl_PL:
      'Bazarr może teraz dodawać napisy do bibliotek przechowywanych na woluminach współdzielonych StartOS. Każdy wolumin, do którego przyznasz Bazarr dostęp, jest montowany w /mnt/volumes pod swoją nazwą, tą samą ścieżką, której używają Sonarr i Radarr, więc mapowanie ścieżek nie jest potrzebne. Wymaga StartOS 0.4.3 lub nowszego.',
    fr_FR:
      'Bazarr peut désormais ajouter des sous-titres aux bibliothèques conservées sur des volumes partagés StartOS. Chaque volume auquel vous donnez accès à Bazarr est monté sous /mnt/volumes avec son nom, le même chemin que celui utilisé par Sonarr et Radarr, de sorte qu’aucune correspondance de chemins n’est nécessaire. Nécessite StartOS 0.4.3 ou ultérieur.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
