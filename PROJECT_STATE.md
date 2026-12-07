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
