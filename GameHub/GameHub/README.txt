GAMEHUB — QUICK START

WHAT'S INCLUDED
- index.html: the main GameHub homepage
- style.css: the design and responsive layout
- script.js: the game list, search, and category filters
- games/: put your individual HTML games in this folder

HOW TO ADD A GAME
1. Create a folder inside games/, for example:
   games/space-runner/
2. Put that game's homepage in:
   games/space-runner/index.html
   (Keep any CSS, JS, images, and other game files in that folder too.)
3. Open script.js.
4. Add a new object to the `games` array, before the closing `];`:

  {
    title: "Space Runner",
    description: "Dodge obstacles and see how far you can go.",
    category: "Arcade",
    folder: "games/space-runner/",
    emoji: "🚀",
    cover: "linear-gradient(135deg, #315caa, #713c9c)"
  }

5. Save and upload the updated files to GitHub.

AVAILABLE CATEGORIES
Arcade, Puzzle, Action, Other

GITHUB PAGES
- Upload the contents of this GameHub folder to the ROOT of your repository.
- Make sure index.html is at the repository root.
- In GitHub: Settings > Pages > Deploy from a branch > main > /(root) > Save.
- Your site will be at https://YOUR-USERNAME.github.io/REPOSITORY-NAME/

IMPORTANT
GitHub Pages is static hosting. This template uses a manually maintained list
in script.js; it does not automatically scan folders. Each game should be a
self-contained HTML game that works when hosted from a subfolder.
