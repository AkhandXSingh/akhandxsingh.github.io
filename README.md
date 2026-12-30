# Akhand Pratap Singh

[Portfolio](https://akhandxsingh.github.io/) · [Customer support](https://akhandxsingh.github.io/#experience) · [Android projects](https://akhandxsingh.github.io/work/) · [Custom ROM gallery](https://akhandxsingh.github.io/work/android-roms/)

I worked as a Customer Support Executive at Niftel Communications and also served as Acting Team Leader. I build Android apps, audio demos and custom ROMs. The homepage highlights both areas of work. The Android project list can be filtered by phone or by Krystra Music.

## Android builds

| Device | Codename | Projects |
| --- | --- | --- |
| realme 3 Pro | RMX1851 | Evolution X, Nusantara OS, Havoc-OS, dotOS, crDroid, PixelExperience, OctaviOS, DerpFest, VoltageOS |
| Redmi Note 10 Pro | sweetin | Evolution X, Havoc-OS, dotOS, PixelExperience |

The phone illustrations are concepts. Each case study links to the original ROM project for its source and credits the project logo. These pages describe my device builds.

## Run locally

With Node.js installed, run `node preview.mjs` in the repository root, then open [localhost:4173](http://127.0.0.1:4173/). The site needs no external JavaScript packages. Stop the preview with Ctrl+C.

## Update the site

- Edit `content.mjs` to change the profile, work experience and Krystra projects.
- Edit `roms.mjs` to change ROM details or device assignments.
- Edit `build.mjs` for the HTML templates and metadata.
- Edit `docs/styles.css` and `docs/app.js` for styling and interactions.
- Images and self-hosted fonts are in `docs/assets/`. The profile photo is `akhand.jpg`, the hero avatar is `akhand-avatar.webp` and the social preview is `portfolio-share.jpg`. Replace `docs/resume.pdf` to update the résumé.

Run `node build.mjs` after changing a template or data file. Commit the updated source and generated files together. GitHub Pages publishes the `docs` folder on the `main` branch. The site uses root-relative URLs and folder-based routes. The same static output works on Vercel.

## Credits

The [reference portfolio](https://vinodjangid.site/) inspired the layout and interactions. Bricolage Grotesque and Plus Jakarta Sans are included with their licenses in `docs/assets/fonts`. The Krystra screenshots come from [Krystra Music](https://krystra-music-site.vercel.app/).
