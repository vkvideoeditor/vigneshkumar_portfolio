# Vignesh Kumar – Video Editor Portfolio

A cinematic, dark-themed freelance video editor portfolio built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**—no frameworks, build steps, or backend required.

## Folder Structure

```text
vigneshkumar_portfolio/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── portfolio.js
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── profile.jpg          # Replace with your portrait photo (recommended 4:5 or 3:4)
│   │   ├── hero-poster.jpg      # Full-bleed cinematic hero background
│   │   └── projects/            # Replaceable thumbnails (project-01.jpg – project-09.jpg)
│   ├── videos/                  # Optional local showreel MP4 directory
│   └── icons/
└── README.md
```

## Replacing Assets Later

1. **Profile Photo**: Replace `assets/images/profile.jpg` with your own portrait image (keep the same filename `profile.jpg`, recommended 4:5 or 3:4 vertical framing).
2. **Project Thumbnails**: Replace `assets/images/projects/project-01.jpg` through `project-09.jpg` with custom stills from your edits (`9:16` for Instagram Reels `01`–`08`, `16:9` for YouTube `09`).
3. **Testimonials**: Edit `PORTFOLIO_CONFIG.testimonials` inside `js/portfolio.js` to insert verified client quotes.
4. **Local Showreel Video (Optional)**: Place a genuine MP4 file at `assets/videos/showreel.mp4` and set `localShowreelVideo: 'assets/videos/showreel.mp4'` in `js/portfolio.js`.

## Running Locally

- Open `index.html` directly in any modern browser, or
- Serve the root folder with any static file server (e.g. VS Code Live Server).

## Deployment

Upload the entire folder directly to GitHub Pages, Netlify, Vercel, or Cloudflare Pages as a static site.
