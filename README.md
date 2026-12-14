# English for Communication Skills (26-AEC-101), step by step

Static Next.js study site for MAKAUT first-year B.Tech 26-AEC-101: step-by-step lessons, an exercise per chapter,
a daily test from finished chapters, and three printable final paper exams.

- Branding (name, paper code, title, storage key, share title) lives in `content/site.ts`.
- Chapters live in `content/chapters/*.ts`, listed in `content/index.ts` (schema in `content/types.ts`).
- Answers: word answers (`text` + `accept`; matching ignores case and punctuation) and self-marked written parts (`model` + `points`) in long questions.
- Exam papers in `content/papers.ts` hold questions only; answer keys are not kept in this repo.
- Progress is stored in the browser (localStorage), with an export code and a WhatsApp share.
- `SUBJECT_FINAL=1 npm run check` validates content; `npm run build` makes the static export in `out/`.
