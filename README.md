# Axon Analytics

One-page analytics for an automation product: key figures, run volume, time saved, automation rate and exception causes.

![Axon Analytics](./screenshot.webp)

[Live demo](https://jk-axon.vercel.app)

## Get started

Download this template only, without cloning the whole repository:

```bash
npx degit Johnkat-Mj/jk-board/templates/axon-analytics my-app
cd my-app
bun install
bun run dev
```

Then open <http://localhost:3512>. No [Bun](https://bun.sh)? Use `npm install` and `npm run dev`.

## What's inside

- **Runs over time**: daily runs, stacked by outcome.
- **Time saved**: hours returned to each team.
- **Automation rate**: the rate of each workflow.
- **Top exceptions**: why runs fail, ranked by count.
- **Light and dark**, responsive, keyboard accessible.

Built with React 19, TanStack Start, [jk-board](https://jk-board.unoforge.com) (React Aria + Tailwind CSS v4), Recharts. Icons: Phosphor.

## Structure

```
src/
  routes/index.tsx           the page
  components/analytics/      one file per card
  components/layout/         sidebar and header
  data/analytics.ts          the sample data
  components/jk/             jk-board components
  styles/default-colors.css  the color tokens, light and dark
```

## Make it yours

- **Data**: replace the sample data in `src/data/analytics.ts` with your own.
- **Colors**: edit the tokens in `src/styles/default-colors.css`.
- **Components**: the files in `src/components/jk/` are yours to edit. Their documentation is on [the jk-board site](https://jk-board.unoforge.com/components/button).

## Scripts

| Command | |
| --- | --- |
| `bun run dev` | start the dev server |
| `bun run build` | build for production |
| `bun run preview` | preview the build |
| `bun run check` | lint and check formatting (Biome) |

## License

[MIT](https://github.com/Johnkat-Mj/jk-board/blob/main/LICENSE)
