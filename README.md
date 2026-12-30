# Monsters on the Loose

A one-page game made from crayon drawings. Letter monsters eat the numbers. Drive the car into a monster to make it spit them out.

Everything is static files, so any web host works. To try it on a computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Adding a level

1. Make a folder in `levels/`, such as `levels/level3/`.
2. Put in `background.jpg` (1170 x 1560, the drawing with the moving pieces erased) and `level.json` (the moving pieces and the level's settings). Copy an existing level to start.
3. Add the folder's name to `levels/levels.json`. The level button appears by itself.
