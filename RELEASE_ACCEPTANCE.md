# V2.1.1 release acceptance — 2026-12-07
Status: source audit completed; production release blocked pending integration and runtime tests.

## Verified source comparison
Legacy src/App.jsx uses localStorage m52_look_archive_private (up to 24 records). Record fields: id (LOOK-...), text, deck (suit first), signature (uppercase 16 hex FNV-1a 64-bit over text + "|" + deck.join("") + "|" + timeIso), dateLabel, timeLabel, fullTimeLabel, timeIso.
V2.1.1 uses moment52-v2-preview; records id (lowercase 64 hex SHA-256 of JSON.stringify({time,deck,obs})), time (canonical UTC ISO), obs (max 300 UTF-16 units), deck (rank first). Existing import only accepts new JSON envelope or new text format; no automatic legacy migration. Existing new storage load validates shape, not digest until individual verification.
Legacy PNG card: 1400x1800; factory front transparent PNG 3500x4500, back 2500x2500, order TXT; factory modal via five logo taps within 1800ms. Legacy Google Forms prefill uses legacy signature, deck, fullTimeLabel and text. New shop is SVG concepts, no preorder or factory controls.

## Integration design (not implemented)
Keep recovered snapshot immutable. Build a separate release candidate. Preserve both localStorage keys and original records; never truncate old observations or overwrite either key on parse failure. Preserve legacy signature and timestamp as original metadata; do not misrepresent rehashing as original signature. Prefer a separate read-only legacy collection and same-origin legacy entry retaining existing export/ordering tools. Validate deck conversion by mapping each suit-first card to rank-first, preserving order. Do not automatically migrate across preview and production origins. Backup before migration. Legacy archive may contain malformed data; handle individual bad records and do not erase raw storage. No customer data should be committed.
Restore PNG export and test dimensions, Chinese text, long text, and actual browser download. Retain factory and Google Form functionality via legacy entry; test without submitting real orders. Recover exact two product photographs from prior assets rather than generate substitutes without approval. If unavailable, keep concept labels.
## Acceptance tests
- Existing production archive opens intact; no storage writes during read-only inspection.
- Empty, malformed, duplicate, valid and tampered fixtures; new import rejects invalid SHA-256; legacy verification independently checks FNV.
- Shuffle has 52 distinct valid cards; UTC timestamps canonical; repeat backup import is idempotent.
- New and legacy records can be exported; PNG and print files verified; mobile layout 360/390/768 and desktop 1440 widths.
- Build both variants; test staged preview with synthetic data, never actual customer records; confirm no accidental external submission.
- Only publish after all critical gates pass; preserve rollback and same-origin old entry.
