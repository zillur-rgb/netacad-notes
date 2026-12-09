# Netacad Study (private)

A small offline-capable study app for the Cisco Netacad *Network Support and Security* course: short notes, German glossary flashcards and self-made quizzes.

This repository is private. The course text is Cisco's copyright, so notes here are written in my own words and quizzes are original.

## Run locally

No build step or dependencies. Serve the folder with any static server:

    npx serve .
    # or
    python3 -m http.server 8000

## Deploy on Vercel

1. Push this repository to a private GitHub repository.
2. In Vercel, choose *Add New Project*, import the repository, and use the default static settings (no build command, output directory `.`).
3. To keep the URL private, enable Vercel password protection if your plan includes it, or use a long, unlisted project name. The page also sends `noindex` so search engines skip it.

## Install as an app

Open the site on your phone and choose *Add to Home Screen*. The service worker caches the app shell so it works offline after the first load.

## Adding content

- `data.js` holds all modules. Add notes under `notes`, German terms under `glossary`, and questions under `quiz` (`answer` is the zero-based index of the correct option).
- Modules 1 and 2 currently have quizzes only. Notes can be added the same way.
