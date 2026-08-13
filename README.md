# Nafisa Zareen Noor: Portfolio (Single Page)

A single-page scrolling portfolio: hero, research, project demo previews, about, contact.
No backend, no routing. Pure static React app.

## Editing text directly on GitHub (no code needed)

All the words on the site live in three small files under `src/content/`. To change any
text, click the file on GitHub, click the pencil (edit) icon, change the text between the
quote marks, and commit. Vercel/Netlify rebuilds automatically within about a minute.

- **`src/content/profile.js`**: your name, the hero headline, intro text, bio paragraphs,
  skills list, email, location, and photo path.
- **`src/content/research.js`**: the five research entries. Each has a `title`, a short
  `status` tag, a `desc` paragraph, and `tags`. Add a new entry by copying one whole
  `{ ... }` block and editing it; delete one by removing its block entirely.
- **`src/content/projects.js`**: the intro paragraph above the project demos, plus each
  project's title, description, and tags (the interactive calculators themselves stay in
  `App.jsx` since that's working code, not text).

**The one rule that matters**: every piece of text must stay inside its matching quote
marks (`'...'` or `"..."`), and every line must still end with a comma. If you're ever
unsure after an edit, GitHub shows a red X on the commit if something broke the file's
structure. That's a signal to undo and try again, not something to work around.

## Changing your photo

Replace `public/photo.png` with a new image (any name works, but if you rename it, also
update the `photo:` line in `src/content/profile.js` to match). If the file is ever
missing or fails to load, the site automatically falls back to showing your initials in a
circle instead of a broken image.

## Structure

```
public/
  photo.png              your photo
src/
  main.jsx                entry point
  App.jsx                  layout, styling, and the interactive project demos
  content/
    profile.js               name, hero, bio, skills, contact
    research.js               the five research entries
    projects.js                project descriptions and tags
```

## Local development

Requires Node.js 18+.

```
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Deploying (Vercel, recommended, free)

1. Push this folder to a GitHub repository (see the separate step-by-step guide if you're
   new to Git; GitHub Desktop works fine for this).
2. Go to vercel.com, sign in with GitHub, "Add New Project", select the repo. Vercel
   auto-detects Vite. No configuration needed.
3. Deploy. Live URL in about a minute. Every future push auto-redeploys, including edits
   made directly on the GitHub website.

## What's a live preview vs. a placeholder

The projects section is a grid of five small tiles, one per dashboard. Clicking a tile
expands its live demo in a detail panel below the grid and scrolls to it; clicking another
tile swaps the detail panel to that project. Each demo keeps one real, working interaction
(a slider or toggle) wired to an actual calculation, so it's not a static screenshot. The
full numeric results are intentionally blurred behind a lock, since the goal is to
demonstrate capability without giving away a free working tool. This is client-side only:
someone determined could still find the numbers in the page source. If you ever need a
real access barrier (for paid consulting demos, for example), that requires a proper
backend gate, a separate, bigger project from this one.
