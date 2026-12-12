# 52! Editorial Import v1.0
Status: proposed handoff contract, 2026-12-12.
Muse delivers one UTF-8 Markdown file per article and a JSON manifest. Do not commit unpublished manuscripts to this public repository.
Required front matter:
- slug: stable ASCII kebab-case
- title: Traditional Chinese display title
- collection: unknown | existence | disentanglement | art-of-being
- author: confirmed attribution
- language: zh-Hant or en
- description: unique plain-text summary
- status: draft | reviewed | approved
- source_version: manuscript/version identifier
- related_slugs: list of article slugs
- discussion_question: optional open question
- published_at: ISO date, assigned only at publication
Optional: translation_slug, cover_asset, cover_alt, references, factual_review_notes.
Body: Markdown headings and paragraphs, no embedded scripts, raw HTML or tracking pixels. References must be verifiable; distinguish scientific evidence, philosophical arguments, metaphors and author hypotheses.
Import gate: explicit approved status and author approval, duplicate-slug check, escaping/sanitizing HTML, verify links and rights for images. Only approved articles become public HTML and sitemap entries. Drafts and original files remain outside the public repository. Never automatically publish unreviewed reader posts.
Each article: independent static URL /journal/{slug}/, unique title/description/canonical, related reading, optional discussion link. Update sitemap with actual published URLs only.
Acceptance: direct URL and reload, mobile, keyboard, HTML content visible without JS, no broken links. The contract is not yet an automated importer.
