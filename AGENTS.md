# AGENTS.md

## Layout

- Rama independiente `04-Gifs-app`, creada desde cero (sin ancestro común con `main`). No contiene los módulos 01, 02 ni 03.
- Todo el código del módulo 04 debe vivir en esta rama. Cuando exista la app, ejecuta comandos npm dentro de su carpeta, nunca en la raíz.
- Antes de editar, ejecuta `git branch --show-current` y `git status --short`.

## Estado

- Rama inicial: solo documentación base (`.gitignore`, `README.md`, `AGENTS.md`).
- Sin CI en la raíz. Los PDFs del curso están ignorados por Git.
