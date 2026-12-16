# nirxnjxn / Portfolio 2027

Run `npm start` with Node.js and Python 3 to preview at http://127.0.0.1:8283.
Run `npm run build` to generate a standalone site at `dist/index.html`. No package installation is required. WebGL powers the scenes. The music previews require internet access.

The build assembles the markup, CSS and ordered scripts in src with the local assets. Three.js and Manrope licences are included under assets.

Run `npm test` to check script syntax and generate the posed studio geometry. To regenerate Blender assets with bpy 5.3.1, run `python3 tools/sculpt.py`, then `npm test` and `python3 tools/scene.py`. The Blender scenes are geometry references. Animation and interactions run in the browser.

## Workshop desktop

Choose Workshop → Open PC. Drag windows by their title bars, minimize them to the dock, or enter `work`, `about`, `music`, `clear` or `exit` in Terminal. Monitor returns to the carousel. Escape returns to the desk.
