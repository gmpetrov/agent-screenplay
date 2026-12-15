# Contributing to Screenplay

Thanks for helping. Bug reports, fixes and ideas are all welcome.

## Before you open a pull request

- **Bug fixes:** open a PR directly. Link the issue it fixes if there is one (`Fixes #26`).
- **New features or behaviour changes:** open an issue first and describe what you want to film and why. Screenplay's scenario format is what agents write, so every new field or step has to stay simple for an agent to use. Agree on the shape in the issue before you write the code.
- **Questions:** open an issue.

## Setup

```bash
npm install
npx playwright install chromium   # for the web end-to-end tests
npm run build
```

Node 22 is what CI uses.

## Making a change

- **Keep PRs small:** one fix or one feature per PR.
- **Scenario format:** the schema lives in `src/scenario/schema.ts`. `npm run build` regenerates `schema/scenario.schema.json` from it. Commit the regenerated file with your change.
- **Docs agents read:** if you add or change something a scenario can do, update `README.md` and `skills/screenplay/SKILL.md` (the guide agents follow) in the same PR.
- **Tests:** add a test that fails without your fix. Unit tests go in `test/`. Tests that need a real browser go in `test/e2e/` (see `test/e2e/web.e2e.test.ts`).
- **No new runtime dependency** without discussing it in the issue first. Screenplay is installed with `npx`, so every dependency slows down the first run.
- Screenplay embeds no AI model and needs no model key. Keep it that way.

## Checks

Run these before you push. CI runs the same ones (unit tests on Linux, macOS and Windows, the web end-to-end tests on Linux):

```bash
npm run typecheck
npm run build
npm test
npm run test:e2e
```

Desktop recording (`"app"` scenarios) needs a real screen and the OS permissions listed in the README, so CI can't test it. If your change touches `src/drivers/desktop.ts`, say in the PR which OS you tried it on.

## In the PR description

- what was wrong or missing, and how you fixed it
- the checks you actually ran, and on which OS

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
