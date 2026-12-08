# Provenance Waveform Visualizer

An interactive visualization that renders artwork ownership history as a continuous waveform. Amplitude and oscillation density encode date precision — well-documented periods read as tall dense ripples, vague centuries as quiet flat swells, and gaps in the record render as dashed silence.

## File structure

```
provenance-waveform/
├── index.html   # markup: landing hero, about section, visualizer
├── styles.css   # all visual styling and CSS variables
├── main.js      # data, wave math, rendering, audio, import parser
├── landing.js   # animated example at the top + Markdown renderer for about.md
├── about.md     # the project description shown on the landing page
└── README.md
```

### Editing the project description

The text between the animated example and the visualizer comes from `about.md`. Edit it and reload the page. It supports headings, paragraphs, **bold**, *italic*, `code`, links, images, lists, quotes, horizontal rules and fenced code blocks. A `#` heading is shown as the section title. The file is fetched at load time, so the page has to be served over HTTP (see below) rather than opened from disk.

---

## Local development

Because `main.js` is loaded as a plain script (no bundler needed), you can open `index.html` directly in most browsers. However, some browsers block local file access for security reasons, so the safest approach is to run a tiny local server.

### Option 1 — Python (no install needed)

```bash
cd provenance-waveform
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

### Option 2 — Node `serve`

```bash
npm install -g serve
cd provenance-waveform
serve .
```

Then open the URL it prints (usually [http://localhost:3000](http://localhost:3000)).

### Option 3 — VS Code Live Server

Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension, right-click `index.html` in the explorer, and choose **Open with Live Server**. It reloads automatically on every save.

---

## Hosting on GitHub Pages

GitHub Pages serves any static site directly from a repository. No build step is required for this project.

### Step 1 — Create a repository

Go to [github.com/new](https://github.com/new) and create a new public repository, e.g. `provenance-waveform`.

### Step 2 — Push the files

```bash
cd provenance-waveform
git init
git add index.html styles.css main.js landing.js about.md README.md
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/provenance-waveform.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 3 — Enable GitHub Pages

1. Go to your repository on GitHub.
2. Click **Settings** (top tab row).
3. In the left sidebar click **Pages**.
4. Under **Source**, choose **Deploy from a branch**.
5. Set the branch to `main` and the folder to `/ (root)`.
6. Click **Save**.

GitHub will build and deploy within about 60 seconds. Your site will be live at:

```
https://YOUR_USERNAME.github.io/provenance-waveform/
```

### Step 4 — Updating the site

Any future `git push` to `main` automatically triggers a redeploy. Changes are usually live within a minute.

```bash
# after editing any file
git add -A
git commit -m "describe your change"
git push
```

---

## Adding or editing artworks

Open `main.js` and find the `ARTWORKS` array near the top. Each artwork has this shape:

```js
{
  id: "unique_id",       // used internally, no spaces
  title: "Artwork title",
  artist: "Artist name",
  when: "c. 1503-06",   // displayed as subtitle
  events: [
    {
      date: 1505,        // decimal year: 1967.1 = ~Feb 1967
      precision: 4,      // 1=century 2=quarter-century 3=decade 4=year 5=month 6=day
      owner: "Owner name",
      place: "City, Country",
      note: "Any contextual note shown on hover."
    },
    // ... more events in chronological order
  ]
}
```

Add a new object to the array and reload — a new tab appears automatically.

---

## Import format reference

The import panel accepts three formats.

**Plain text** (one event per line or semicolon-separated). The parser extracts dates in any of these forms:

| Input example | Parsed as |
|---|---|
| `5 March 1937` | Exact day, precision 6 |
| `March 1937` | Month, precision 5 |
| `1937` | Year, precision 4 |
| `1820s` | Decade, precision 3 |
| `early 19th century` | Quarter-century, precision 2 |
| `19th century` | Century, precision 1 |

**CSV** — any CSV with a column whose header contains the word `provenance`. Optionally a `title` or `objectTitle` column. Capped at 25 rows. NGA opendata format works out of the box.

**JSON** — a plain array of event objects matching the shape above.
