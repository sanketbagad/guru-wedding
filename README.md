# Yogesh & Pooja — Wedding Invitation

A Next.js wedding invitation site: white textured envelope with a gold heart wax seal
("Click to open"), then the invitation with scratch-to-reveal date, countdown,
schedule, venue and an English / मराठी switch.

## Edit the text
All wording, dates, the map link and calendar links are in `lib/content.js`.

## Music
The site plays an original instrumental (Raag Yaman: tanpura, santoor, flute, soft tabla)
generated in the browser. To use your own song instead, upload an MP3 named
`music.mp3` into the `public/` folder — the site will play that file automatically.
Only use a song you have the right to share publicly.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com → Add New → Project → import the repository.
3. Framework preset: Next.js (detected automatically). Click Deploy.
