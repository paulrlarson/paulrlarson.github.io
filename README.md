# Paul Larson, personal executive site

A static website: plain HTML, CSS, and JavaScript with no build step. Any free static host can serve this folder as it is.

## What is in this folder

| File | Purpose |
| --- | --- |
| `index.html` | Home page |
| `methodology.html` | The three focus areas: approach, credentials, track record, and applications and exchanges |
| `analysis.html` | Conflict Analysis (commentary): how each one is built, plus published pieces listed from `site-config.js` |
| `assessment.html` | Conflict Assessment (briefing): how each one is built, published assessments, and the earlier scenario briefs, listed from `site-config.js` |
| `briefings.html`, `scenarios.html`, `forecast.html` | Redirects to the new pages, so old links keep working |
| `about.html` | Executive profile and CV, keyboard-accessible field map, and print or save-as-PDF header |
| `contact.html` | Connect page: topic-routed inquiry form, Copy Email button, LinkedIn, and Substack |
| `404.html` | Page shown for a wrong address |
| `robots.txt` / `sitemap.xml` | Search crawler directives and canonical sitemap |
| `site-config.js` | **The one file to edit for routine updates** |
| `assets/` | Styles, scripts, the field map graphic, and the favicon |
| `tools/check_site.py` | Pre-publish checks and SEO file updater |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are |

## Preview on your Mac

Double-click `index.html` to open it in your browser. For the most accurate preview, run this in Terminal from this folder and open http://localhost:8080:

```
python3 -m http.server 8080
```

## Rename the Substack series

Open `site-config.js` and change these two lines:

```
seriesName: "Paul's Peace Park",
substackUrl: "https://paulspeacepark.substack.com",
```

Every page fills in the series name and Substack links from those lines. Also update the `substackUrl` inside each card if the Substack address changes.

## Add a new Conflict Analysis

In `site-config.js`, copy one block and paste it at the top of the `analyses` list, so the newest piece comes first:

```
{
  category: "Region · Topic",
  title: "Title of the new piece",
  date: "Dec 2026",
  summary: "One or two sentences on what the piece argues.",
  substackUrl: "https://paulspeacepark.substack.com/p/the-post-slug"
},
```

- Leave `substackUrl` as `""` to link to the main Substack publication home.
- The first two pieces in the list appear on the home page.

## Add a new Conflict Assessment

In `site-config.js`, add a block at the top of the `assessments` list, with the same fields as above. Assessments appear on the Conflict Assessment page; that page hides its "Published Conflict Assessments" section while the list is empty. The `scenarios` list holds the earlier stand-alone scenario briefs and is not added to any more, because each Conflict Assessment carries its own scenarios.

## Optional settings in site-config.js

- **Reimagine Task Force link.** Paste the address into `reimagineUrl` to turn the phrase "Reimagine Task Force" on the profile and focus-area pages into a link. Empty means plain text.
- **Send inquiries without the visitor's email app.** By default, the inquiry form opens the visitor's email app with the topic, name, and message filled in (and offers a one-click copy fallback for webmail users). To send inquiries straight to your inbox instead, create a form at formspree.io, then paste its endpoint into `formspreeEndpoint`. The button text changes to "Send Inquiry" automatically.

## Privacy

- No phone number appears anywhere on the site.
- The email address is stored in two parts in `site-config.js` and is only assembled when a visitor selects "Copy Email Address", "Show Email", or submits the inquiry form, which keeps it away from simple address-harvesting bots.

## Run the checks before publishing

From this folder:

```
python3 tools/check_site.py
python3 tools/check_site.py --online
```

The first command checks the writing rules (no long dashes, banned words, internal pipeline details, phone numbers, or a plain-text email address), every internal link and anchor, and the Reimagine link if one is set. The `--online` option also tests every external link. LinkedIn blocks automated checks, so open that link by hand.

## Publish for free

A free GitHub account is enough. GitHub Pages hosting is included for public repositories at no cost.

**GitHub Pages with GitHub Desktop (recommended)**

GitHub account: `paulrlarson`. Live address once published: https://paulrlarson.github.io

1. Install GitHub Desktop (free) from desktop.github.com and sign in with the `paulrlarson` account.
2. Choose File, then Add Local Repository, and select this folder.
3. Select "Publish repository". In the Publish Repository window, change the Name to `paulrlarson.github.io`, clear the "Keep this code private" checkbox, and select Publish Repository.
4. On github.com, open the `paulrlarson.github.io` repository, then Settings, then Pages. Under "Build and deployment", set Source to "Deploy from a branch" and Branch to `main` and `/ (root)`, then Save (skip this if it is already set). The site goes live within a few minutes.

To update the site later: edit files, then in GitHub Desktop write a short summary, select "Commit to main", then select "Push origin".

**GitHub Pages from Terminal (alternative)**

Create an empty public repository named `paulrlarson.github.io` at github.com/new (no README), then run from this folder:

```
git remote add origin https://github.com/paulrlarson/paulrlarson.github.io.git
git push -u origin main
```

GitHub asks for a personal access token rather than your password when pushing from Terminal, which is why GitHub Desktop is the simpler route. Then complete step 4 above.

**Other free hosts that serve this folder as it is**

- Cloudflare Pages: create a Pages project with Direct Upload and upload this folder. Choose Direct Upload or Git at the start, because Cloudflare does not let a Git-connected project switch to Direct Upload later.
- Netlify Drop: drag this folder onto app.netlify.com/drop.

A custom domain (for example paullarson.com) can be added later on any of these hosts. The domain itself costs a yearly registration fee; the hosting stays free.
