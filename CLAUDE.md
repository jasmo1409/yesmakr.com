# YesMakr

Static Next.js export served by the Cloudflare Worker `yesmakr-com` at yesmakr.com.

## Shipping a change
1. Branch from the latest `main`. Never commit straight to `main`: a push there goes live.
2. Run `npm run build`. It type-checks, builds and runs `scripts/check-site.mjs`.
3. Push the branch and open a pull request that says what changed.
4. Merge only after Jakub approves. Cloudflare then builds and publishes.
5. Check that the Cloudflare build succeeded and that the changed page works on yesmakr.com.

Do not run `wrangler deploy` by hand. Do not commit `out/`.

## Adding a template
1. `lib/templates.ts`: add to `TemplateId` and `TEMPLATES`.
2. `app/_components/landing-client.tsx`: add to `TEMPLATE_ICONS`, `CARD_GRADIENTS`,
   `CARD_BG_LIGHT` (the build fails if one is missing).
3. `lib/template-order.ts`: add its last useful day to `LAST_DAY`, or `null` and a place in
   `ALL_YEAR`. This decides where it appears on the home and create pages.
4. `public/_redirects`: add the short link, with and without a trailing slash.

## Analytics
`public/track.js` holds the cookie banner and Google Analytics, for the app and the demos.
- Nothing is sent before consent, or from any host except yesmakr.com.
- Never send question text. Use `track()` from `lib/track.ts`, or `window.ymTrack` in demos.
- Events: `yes_click`, `no_attempt` (first try only), `link_copy`, `share_click`, `booking_click`.
- Outreach links: add `?p=<code>` to the full demo address, one code per prospect, no personal names.
- New demo pages must include `<script src="/track.js" defer></script>`.
