# 52! — The Only Moment | PROJECT_STATE

Updated: 2026-12-07 (Asia/Taipei)

## Recovery checkpoint
- Version: 2.1.1; recovered from Vercel deployment `dpl_4NGsHLU9dxKF51igf3UVTvveZp1P` (READY, preview).
- Preview: https://moment52-gwqfnye4w-wenchiehs-projects.vercel.app/
- Production: https://moment52.vercel.app/ (unchanged by recovery).
- Repository: https://github.com/onsaleking-bot/moment52
- Recovery branch: `recovery/v2.1.1-20261207`; existing React source retained without replacement.
- Recovered files: `recovery/v2.1.1/index.html`, `build.cjs`, `package.json`.
- Vercel file SHA-1: index.html `d25dd79a6bb99999b8b8e9822fe2e476245f6379`; build.cjs `cc6c7444512ceff83a3c59aac81a887c504ff737`; package.json `300baa1feac4634973dfba1486cf03d88a49b760`.
- HTML recovered from HTTP response after removing Vercel feedback script; SHA-1 matched original deployment file in recovery inspection.

## Design intent
A museum of the present, not fortune telling, motivational content or a technology demo. This Moment Will Never Happen Again. Editorial museum aesthetic. Look / Listen / Click; latter two remain future work. Memento Mori concept products. Do not redesign during recovery.

## Release gates (pending)
1. Verify restored files and build (`cd recovery/v2.1.1 && npm run build`).
2. Compare legacy React archive (`m52_look_archive_private`) with new archive schema; preserve existing localStorage, original card export and legacy entry. Test migration on fixtures, not actual user data. Avoid overwriting old data.
3. Verify two intended product photographs and print/export assets; latest HTML does not establish their integration.
4. Test desktop/mobile, shuffle, signature, archive, download/import and failure paths.
5. Stage and test production before promoting; retain rollback to existing production. Do not enable paid services.

## Handoff protocol
Read this file and inspect actual Git/Vercel state before changing code. Update this checkpoint and changelog after each verified release. Recovery is not production approval; do not claim untested features work. Original DESIGN.md was not found on main; reconstruct design documentation only from verified project material and label it accordingly.

## V2.2.0 compatibility checkpoint — 2026-12-07
- Branch `release/v2.2.0-compat`; source in `release/v2.2.0/`. Recovery snapshot remains intact.
- Legacy archive read-only viewer and raw JSON export implemented; original storage key and legacy signature retained. Test script `test-legacy.cjs` committed; runtime test evidence must be recorded before release.
- PNG export implemented in commit `48b46dc86ad15ff5a4ff6bb1ad61b76f0bd2f822`: modern and legacy records, 1400x1800, complete card order, UTC time and original content hash; validates record before rendering. No silent text truncation; overly tall text returns error and recommends original backup. Browser rendering, download and font coverage remain untested.
- Pending: browser acceptance tests, factory print and order functions, original product photos, preview deployment and production approval. Production unchanged. No additional paid services enabled.

## Factory Export checkpoint — 2026-12-07
- Implemented factory export in `release/v2.2.0/index.html`, commit `3b5ea54d28a329d9ed599fd82949732eef2680c9`.
- Both modern and legacy record views open a local test-only dialog. Original content hash is verified before export. Front transparent PNG 3500x4500; back 2500x2500 with full observation, original hash and card sequence; sample Order TXT with order identifier, size, garment color. Black garment uses off-white ink; white/cream uses dark ink. No customer name field, no network submission or preorder enabled. Long text that cannot fit fails explicitly rather than truncating.
- Source readback confirmed; browser rendering, actual download, transparency, print color, typography, physical print dimensions and order flow remain untested. PNG pixel dimensions do not establish print DPI; printer must approve output.
- Pending: actual browser/build acceptance, exact product photo recovery, verify original Google Form and field mapping before any preorder activation, protected preview deployment, production release approval. Main and production untouched by this change.

## Museum Shop and preview release — 2026-12-07
- Original two AI concept WebP photographs recovered from shop-preview.html, embedded without byte changes (base64 lengths 154216 and 86996), verified by GitHub readback. Commit `ee2f84020be777c93052cc954bba6fd2b7364cb7`. No actual product photography claim. Preorder remains closed.
- Preview deployment ID `dpl_8dgqXF6ivAyrXdzc8RWFCdrWSysS`, URL https://moment52-29wqlxmbd-wenchiehs-projects.vercel.app/ , READY, target preview (null), HTTP 200. Source HTML blob `836f764cc71913e7bd88346703617a8d3ba361f0`; deployed HTML exactly matches GitHub after stripping Vercel feedback script: true.
- Git automatic deployment `dpl_DgSZxcburUGY8Ho14tTGXr1XKzz3` built legacy React root, not V2.2.0. Correct preview created with explicit files from release/v2.2.0/ and deployment build command `node test-legacy.cjs && node build.cjs`. Vercel logs confirm all nine tests passed: valid, tampered, duplicateCard, invalidDate, mixed, rawPreserved, malformed, empty, converted. No dependency vulnerabilities reported by npm for this dependency-free preview. These are core logic tests, not browser end-to-end tests.
- Production HTTP 200; V2.2.0 marker present: false. No production promotion performed.
- Pending: protected preview desktop/mobile browser interactions, PNG and transparent print output inspection, same-origin legacy fixtures, legacy full entry, preorder form validation, printer sample/terms, production migration and rollback plan. Do not promote until critical tests pass. Preserve existing production domain and deployment protections.

## V2.2.1 design refinement — 2026-12-07
- User requested plain-language mathematical premise and intact digit-group wrapping. Updated museum section only, preserving visual identity and product/function code. Added 52 factorial expansion, scientific notation, illustrative 8-billion-person shuffle scenario, distinction between mathematical fact and philosophical interpretation, and Look CTA.
- Exact factorial computed with BigInt; 23 comma-delimited groups displayed as nonbreaking flex items (no splitting inside groups); mobile layout becomes single column at 800px. Browser viewport visual verification remains pending.
- HTML commit `4087c48e2e7655ce4f9a4b04dcacf2f0f47459fe`; package version bump commit `ea779f13917b6b89400a1efd172042d34f655b44`.
- Preview `https://moment52-18tloo8xi-wenchiehs-projects.vercel.app/`, deployment `dpl_s4dyxoye9VtyiGKHUhaKqzebDJhd`, READY, HTTP 200, target preview; served source matches GitHub after removing Vercel feedback script. All nine legacy regression tests passed in actual Vercel build. Previous V2.2.0 preview retained. No production promotion or paid service added.
- Pending: visually verify wrapping on desktop/mobile and all earlier browser acceptance gates. Preorder remains closed. New preview origin does not inherit localStorage from previous preview.

## Production release gate — 2026-12-07
- Rechecked preview dpl_s4dyxoye9VtyiGKHUhaKqzebDJhd: HTTP 200, HTML exact match to GitHub blob dbc0efd9aa0a536880de0cbcec7a289bedb59729.
- Confirmed latest production dpl_BPtY8eQyLgbN7ohSJzadPUioA83k READY, rollback candidate true, main commit 84f5daa9e4809f267c4f08982ee61e10909b7586.
- Release HOLD: verified candidate has read-only legacy viewer and retains both storage keys, but no same-origin legacy application entry. Browser E2E, actual PNG output, mobile and same-origin fixture validation not yet evidenced. Do not promote this candidate until gates pass. No production changes made.

## V2.2.1 Public Beta production release — 2026-12-07
- Owner approved Public Beta release and waived full legacy app entry because no legacy collections need preservation. Read-only legacy compatibility and both localStorage keys retained.
- Production deployment `dpl_HCVR8jyPmMdktKH6VxmqDhHNDwBC`, READY, target production, aliases moment52.vercel.app and moment52-wenchiehs-projects.vercel.app. Public URL https://moment52.vercel.app/ returned HTTP 200 and exact HTML match to GitHub blob `dbc0efd9aa0a536880de0cbcec7a289bedb59729` after stripping injected feedback script. Preview promotion rejected 422; production rebuilt from verified preview `dpl_s4dyxoye9VtyiGKHUhaKqzebDJhd` using redeploy. Production build succeeded; nine regression passes verified in preview build, not repeated in production logs. Browser E2E/mobile/PNG print validation remains outstanding; owner authorized public beta. Preorder closed, Listen/Click not open. No additional paid service activated.
- Rollback candidate before switch: `dpl_BPtY8eQyLgbN7ohSJzadPUioA83k` (main commit `84f5daa9e4809f267c4f08982ee61e10909b7586`). Main still contains legacy app; production currently deployed from explicit V2.2.1 source, so do not push main or assume Git automatic deployment builds the new site. Future work should reconcile deployment configuration and repository production branch before further releases.
