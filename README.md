# Axiom Maths

Practice for Cambridge International A Level Mathematics (9709), Papers 1 to 6. It is the maths version of
[Physics-A2-](https://github.com/telmuunda/Physics-A2-).

- **Exam questions**: original questions with mark schemes. Typed answers are marked by what they mean, so `ln 9` and `2 ln 3` are the same.
- **Results to know**: recall practice that shows which results the formula list (MF19) leaves out.
- **Integration methods**: choose the method, then finish the integral.
- **Hypothesis tests**: Paper 6 tests, one mark at a time.
- **Common mistakes**, **Formulae** and **Graphs** for reference.

Answers and marks are saved in the browser. There is no server and no account.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `dist/`, which works on any static host. `npm run lint` checks types, and `npm test`
checks the marker and all the content.

## Publish it

Each push to `main` is tested, built and published to <https://telmuunda.github.io/maths-a2/> by
`.github/workflows/pages.yml`. In the repository settings, the Pages source must be **GitHub Actions**. With
**Deploy from a branch**, GitHub serves the unbuilt source and the page is blank.

## Add a question

Add an entry to the file for its paper: `src/data/questionsPaper1.ts`, `questionsPaper2.ts`, `questionsPure.ts` (Paper 3) or `questionsApplied.ts` (Papers 4 to 6). The types in `src/data/types.ts` and
`AnswerField` in `src/utils/marking.ts` explain each field. Then run `npm test`.
