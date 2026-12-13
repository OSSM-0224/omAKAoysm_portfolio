# Om Mhatre - Resume 2026

The resume is built from a single HTML file so it is easy to update.

| File | Purpose |
| --- | --- |
| `om-mhatre-resume-2026.html` | Editable source (A4, print CSS) |
| `../public/Om_Mhatre_Resume_2026_13-12-2026.pdf` | Latest rendered PDF |

The site's resume buttons read `resumeHref` from `src/data/contact.ts`. Update
that constant whenever the PDF is renamed.

## Regenerate the PDF

Edit the HTML, then render it with headless Edge:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" `
  --headless=new --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="D:\OSS_program\omAKAoysm_portfolio\public\Om_Mhatre_Resume_2026_13-12-2026.pdf" `
  "file:///D:/OSS_program/omAKAoysm_portfolio/resume/om-mhatre-resume-2026.html"
```

Rename the output to include the date of the update.

## ATS rules this file follows

- One A4 page.
- Section order: Experience -> Projects -> Skills -> Education.
- No Summary section (the target ATS rejects it for under 10 years of
  experience).
- Dates use `MM/YYYY - MM/YYYY` format.
- Every experience role has 3-4 bullets.
- Every project has 3-4 bullets.
- Bullets use an ASCII `-` in the text (not a CSS background) so ATS parsers
  can detect list items and count bullets.
- Skills use the required categories: Programming Languages, Data Science,
  Data Visualization, Databases, Tools (plus Frameworks & Libraries).
- Every skill listed in Skills is mentioned in at least one experience or
  project bullet.
- `CSS3` appears in the most recent role and at least twice across Experience.
- Only real, evidenced skills are listed. Do not add Django, GraphQL,
  Kubernetes, or any other technology unless there is actual work to back it
  up.

## Notes

- Keep body punctuation ASCII-only. Edge's headless PDF export maps en dashes,
  em dashes, middle dots, and bullet glyphs to replacement characters, which
  breaks text extraction. Use `-`, `|`, and `/` instead.
- Keep headings and body text in normal flow. Do not absolutely position text,
  or PDF text extraction will read content out of order.
