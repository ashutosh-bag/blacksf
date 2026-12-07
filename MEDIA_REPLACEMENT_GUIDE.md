# Replacing Logo, Hero Video, and Pictures

All media slots are centralized in [`src/config/media.ts`](src/config/media.ts).

1. Create a folder `public/media/` and place your assets there:
   - `public/media/logo.svg` (or `.png` / `.webp`)
   - `public/media/logo-dark.svg` (optional dark-ink version for the scrolled white header)
   - `public/media/bsf-hero.mp4` (hero background video)
   - `public/media/bsf-hero-poster.jpg` (optional first-frame image shown paused behind the Black Soldier Fly SVG before zoom completes)
   - `public/media/pillar-protein.jpg`, `pillar-reset.jpg`, `pillar-frass.jpg`, `pillar-lipids.jpg`
   - `public/media/stage-1.jpg` ... `stage-4.jpg`

2. Update the paths in `src/config/media.ts`:
   - `brand.logoSrc`: `"/media/logo.svg"`
   - `brand.logoDarkSrc`: `"/media/logo-dark.svg"`
   - `hero.videoSrc`: `"/media/bsf-hero.mp4"`
   - `hero.posterSrc`: `"/media/bsf-hero-poster.jpg"`
   - Set `imageSrc` on each item inside `pillars` and `stages`.

The Black Soldier Fly SVG window cutout keeps the video **paused at `0:00`** while zooming open and starts playing automatically once the SVG completely zooms out past the screen edges.
