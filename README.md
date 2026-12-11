# romy.video

The website for Romy, the video teleprompter for iPhone, made by Novara LLC: the home page, Privacy
Policy, Terms of Use and Support. Next.js (App Router) with Tailwind, hosted on Vercel (the "romy"
project). Built from outfika.com's site (`~/Developer/outfika-web`), so the two look alike.

- `main` is production on Vercel; work on `feature/development` and merge after the owner reviews.
- The legal and support text lives in `content/*.md`; `lib/markdown.tsx` renders it. Keep it true to
  what the app does (the app repo is github.com/dacharya18/Teleprompter, private). Change "Last updated"
  when the words change.
- Prices are in `lib/pricing.ts`, the one place on the site.
- Screens in `public/screens` are real captures from the app's `StorePictures` UI tests on an iPhone 17
  simulator, with the status bar at 9:41 (`xcrun simctl status_bar <id> override --time 9:41`), scaled
  to 603 x 1311. The person on the camera is the app's drawing, never a real stranger. The hero draws the
  Dynamic Island over them, so pick frames with no word in the top 49 points (the first line still in its place).
- The feature pictures in `public/art` are the App Store pictures' art without their headlines: a real screen
  in a phone with one real piece lifted out. The app repo makes them with
  `store-posters plan-posters.json <fonts> <screens> <out> web` (see its `docs/store-listing.md`), scaled to 660 x 1280.
  Put a new set in a new dated folder so no cache serves an old picture.
- Run it on another port than 3000: `npm run build && npm run start -- -p 3100`.
