# portfolio

Personal site — data scientist and software engineer.

Built with Next.js (static export), Tailwind CSS, and TypeScript. No UI or charting
libraries: the timeline and the commit calendar are hand-rolled.

## Running it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export to out/
```

## Layout

| Path | What's in it |
|---|---|
| `src/content/site.ts` | Every fact on the page — roles, dates, links |
| `src/content/commits.ts` | Generated commit counts behind the calendar |
| `src/components/VerticalTimeline.tsx` | The sticky timeline in the left margin |
| `src/components/CommitCalendar.tsx` | The contribution grid |
| `src/components/Figure.tsx` | Section and margin-note primitives |
| `scripts/gen-commits.mjs` | Regenerates `commits.ts` from a local git history |

Colour and type tokens live at the top of `src/app/globals.css`.
