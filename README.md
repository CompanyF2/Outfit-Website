# Company F-2: The Fighting Foxes

The website for Company F-2, the "Fighting Foxes", an Army ROTC-affiliated outfit in the 1st Brigade of the Texas A&M University Corps of Cadets (est. 1959). It's a fast, mobile-friendly, multi-page site. It uses plain HTML, CSS and JavaScript, so there is no build step and nothing to install.

## Pages

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Video-background hero with mottos, overview and key facts, "What We Do" cards, join banner |
| About | `about.html` | Outfit history from *The History of Company F-2*: who we are, a timeline of key moments (1959–today), logos through the years, notable alumni, and the full command roster since 1959 |
| Activities | `activities.html` | Filterable photo gallery (Corps, Campus, Service, Outfit Life) with a full-screen viewer |
| Join | `join.html` | Who can join, the Linktree button, social links, and the FAQ |

Each page is its own complete HTML file with all of its content written directly in it. The only script, `js/site.js`, runs the mobile menu, the video pause button, the gallery filters and photo viewer, and the scroll animations. The pages still show all their content with JavaScript turned off.

It supports dark mode automatically and is keyboard- and screen-reader-friendly.

## Editing content

Open the page's `.html` file in any text editor (or GitHub's web editor) and change the text between the tags.

- **Change the menu or footer:** they're repeated at the top and bottom of every page, so make the same change in all four files. (Tip: most editors have "find and replace in files".)
- **Home page video:** replace `assets/video/hero.mp4` (and `hero.webm`, or delete that `<source>` line in `index.html`) with your own footage, keeping the same names. Also replace `hero-poster.jpg` with a still from it; it shows while the video loads. Short (10–20 s), muted, landscape clips under about 5 MB work best. The included video is an abstract red-and-black placeholder.
- **Gallery photos:** put photos in `assets/gallery/`, then add `style="--img: url('assets/gallery/your-photo.jpg')"` to that tile's `<figure>` in `activities.html`. The comment above the gallery has an example. Tiles with photos can be clicked to view full screen.
- **History content:** the crest, historical logos and alumni photos are in `assets/history/`. To add the next year's command team, add a row at the top of the roster table in `about.html` and update the "Command Team" box above it.
- **Social links:** the links are in the footer of every page and in the "Connect with us" card on `join.html`.

To change colors, edit the variables at the top of [`css/styles.css`](css/styles.css) (`--red`, `--gold`, `--ink`, and so on).

The fonts (Barlow Condensed for headings, Inter for body text) are bundled in `assets/fonts/`, so the site doesn't depend on Google Fonts. Both are free to redistribute under the SIL Open Font License.

## Previewing locally

Open `index.html` in a browser (the links between pages work straight from the files), or run a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publishing with GitHub Pages (free)

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick your branch (for example `main`) and the `/ (root)` folder, then click **Save**.
4. The site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## Adding a contact form

A static site has no server, so there's no contact form yet. To add one, sign up for a free form service such as [Formspree](https://formspree.io) and paste its form code into `join.html`.
