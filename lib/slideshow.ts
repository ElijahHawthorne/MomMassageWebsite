import fs from 'node:fs';
import path from 'node:path';

// The homepage slideshow shows every image in public/images/slideshow/.
// To add a photo, drop it in that folder; to remove one, delete it. No code changes needed.
// Photos play in filename order, so prefix names to control it: 01-room.jpg, 02-stones.jpg, ...
//
// This runs when the site is built (the site is a static export), so a new photo appears
// after the next deploy. In `npm run dev` it re-reads the folder on every page refresh.

const SLIDESHOW_DIR = path.join(process.cwd(), 'public', 'images', 'slideshow');
const IMAGE_FILE = /\.(jpe?g|png|webp|avif|gif)$/i;

export function getSlideshowImages(): string[] {
  if (!fs.existsSync(SLIDESHOW_DIR)) return [];

  return fs
    .readdirSync(SLIDESHOW_DIR)
    .filter((name) => IMAGE_FILE.test(name) && !name.startsWith('.'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((name) => `/images/slideshow/${encodeURIComponent(name)}`);
}
