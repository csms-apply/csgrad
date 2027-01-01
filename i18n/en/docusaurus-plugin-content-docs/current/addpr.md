---
slug: /contribute
title: "How to Open a PR for CS Grad: From Fork to Merge and Deploy"
sidebar_label: "How to Open a PR"
description: "The full workflow for contributing to CS Grad with a PR: fork the repository, create a branch, preview locally, run the right checks, write the PR, and see how the site deploys automatically after merge."
---

# How to Open a PR for CS Grad

CS Grad's program guides, useful docs and website code all live in the [GitHub repository csms-apply/csgrad](https://github.com/csms-apply/csgrad). You are welcome to open a Pull Request (PR) to add a program guide, correct outdated information or fix a problem with the site.

:::tip Only want to submit your own admission results?
Admission results (DPs) do not go through a PR. Just fill in the form on the website. See [How to Submit a DP](/datapoints-submission-guide).
:::

## What belongs in a PR

| What you want to do | Where to change it |
| --- | --- |
| Edit or add a program guide | The tier directories under `docs/` (`SSS`, `SS`, `S`, `A+`, `A`, `A-`, `B+`, `B`, `B-`, `C+`), one `.md` file per program |
| Edit or add a "useful doc" | `docs/useful_docs/` |
| Add an image | `static/img/`, referenced in docs as `/img/filename` |
| Fix a site feature or style | `src/` (pages are in `src/pages/`) |

If you are only changing a few words, you do not need a local setup. Open the file on GitHub and click the pencil button in the top right corner. GitHub will fork the repository and create the PR for you.

## Step 1: Fork the repository

1. Open the [CS Grad repository](https://github.com/csms-apply/csgrad) and click Fork in the top right corner

![Fork button on the CS Grad GitHub repository](/img/en/fork.png)

2. Click Create fork to fork the project to your own account

![GitHub Create fork form for CS Grad](/img/en/createfork.png)

## Step 2: Clone it and create a branch

Replace `<your-username>` below with your GitHub username:

```bash
git clone https://github.com/<your-username>/csgrad.git
cd csgrad
git checkout -b docs/update-cmu-mscs
```

The branch name is up to you, as long as it shows what changed, for example `docs/update-cmu-mscs` or `fix/tracker-typo`. Do not make changes directly on `main`.

## Step 3: Preview locally

You need Node.js 20, or 22 and above (CI uses Node.js 24).

```bash
npm ci
npm start
```

Your browser will open `http://localhost:3000`. The page reloads automatically when you save a file.

## Step 4: Make your changes

### How to write a program guide

Each program file starts with a front matter block, followed by the body. The source files under `docs/` are written in Simplified Chinese. When adding a program, follow the existing files in the same tier directory:

```md
---
slug: mit-cse
title: "MIT CSE 申请指南：课程与项目体验"
sidebar_label: "MIT CSE"
description: "一两句话概括这个项目，会显示在搜索结果里。"
---

# MIT CSE

## 项目介绍

## 录取bar 和dp

## 找工情况

## 转博
```

A few requirements:

- Write facts and cite sources where you can (official website links, employment reports, your own experience). For information that changes, such as class size, tuition and deadlines, follow what the official website currently says.
- In admission or job search cases, do not include anything that could identify a specific person (name, student ID, contact details and so on).
- `slug` decides the page URL. Do not change the `slug` of an existing page, or old links will break.

### Regenerate the Traditional Chinese version after changing Chinese content

The Traditional Chinese version of the site is generated automatically from the Simplified Chinese content. Whenever you change a file under `docs/` or Chinese copy in a page, run:

```bash
npm run generate:traditional
```

Then commit the generated changes under `i18n/zh-Hant/` as well. CI fails if you leave them out.

Translations for English, Japanese, Korean, Vietnamese and Spanish are under `i18n/<locale>/`. You can update them too, or change only the Chinese and let the maintainers fill in the other languages. Just mention it in the PR.

## Step 5: Check before you commit

CI runs the full build and test suite on every PR, so you do not need to run everything locally. Pick what to run based on what you changed:

| What you changed | What to run locally |
| --- | --- |
| `docs/` or Chinese copy | `npm run generate:traditional`, then `npm run test:traditional` |
| Added, renamed or moved a program file | `npm run test:catalog` |
| Pages or components (`src/`) | Look at the changed page in a browser, then run `npm run test:ux` |
| `package.json` dependencies | `npm run test:dependencies` and `npm run audit:dependencies` |

To verify everything once locally, run `npm run build`. Note that CI requires the build to finish with **no warnings at all** (a broken link, for example). Any warning counts as a failure.

## Step 6: Commit and open the PR

```bash
git add .
git commit -m "Update CMU MSCS 2027 Fall deadline"
git push origin docs/update-cmu-mscs
```

Then open the page of your fork. GitHub will show a Compare & pull request prompt. Click it and confirm that the target is the `main` branch of `csms-apply/csgrad`.

Write the PR like this:

- **Title**: one sentence that says what changed, for example "Update CMU MSCS 2027 Fall deadline".
- **Description**: what changed, why, and where the information comes from (an official link or your own experience). Attach a screenshot if you changed a page.
- **One PR does one thing**: if you change three unrelated programs, open three PRs. They get reviewed faster and do not block each other.

## What happens after the PR

1. **Automatic CI checks**: the PR triggers the checks in the `Deploy Docusaurus` workflow, including the dependency security audit, program catalog and legacy link tests, a warning-free build, Traditional Chinese content tests and SEO checks. If this is your first contribution, CI may not start until a maintainer approves it.
2. **Maintainer review**: if something needs changing, a maintainer will comment on the PR. Keep committing to the same branch and the PR updates automatically.
3. **Merge and deploy**: after the merge to `main`, CI runs once more. When it passes, the site is deployed automatically to [csgrad.com](https://csgrad.com/), usually within a few minutes. If CI fails, the live site stays on the old version and is not broken.

## License

By opening a PR you agree to release your contribution under the repository's existing licenses:

- Website code (`src/`, `plugins/`, `scripts/` and the config files in the root directory): MIT
- Guide content and images (`docs/`, `i18n/`, `research/`, `static/`): CC BY-NC-SA 4.0

## If you run into problems

Ask in [GitHub Issues](https://github.com/csms-apply/csgrad/issues), on [Discord](https://discord.gg/g9x4WCX2xz), or in the QQ group (1039432843).
