# YesMakr 💘

Fun interactive Yes/No question pages with dodging No buttons.

## Deployment

Every push to `main` is built and published to yesmakr.com by Cloudflare Workers Builds
(Worker `yesmakr-com`). No manual deploy is needed.

`npm run build` type-checks the code, builds `out/`, then runs `scripts/check-site.mjs`,
which checks templates, palettes, fonts, short links and demo pages. If any step fails,
Cloudflare does not deploy and the live site stays as it was.

To undo a release, revert the commit on `main`, or roll back in Cloudflare:
Workers & Pages > yesmakr-com > Deployments.

`out/` is generated, so it is not committed. Edit `public/` instead.

### Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Project Structure

```
yesmakr-cloudflare/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Animations & styles
│   ├── _components/        # Landing client component
│   ├── ask/                # Interactive question page
│   └── create/             # Customization page
├── lib/
│   └── templates.ts        # Templates, palettes, fonts config
├── public/                 # Static assets
├── wrangler.jsonc          # Cloudflare Workers config
├── next.config.js          # Static export config
├── tailwind.config.ts      # Tailwind CSS config
└── package.json
```
