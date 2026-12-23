---
slug: /contribute
title: "如何给 CS Grad 提 PR：从 Fork 到合并上线"
sidebar_label: "如何提 PR"
description: "给 CS Grad 提 PR 的完整流程：Fork 仓库、建分支、本地预览、要跑哪些检查、PR 怎么写，以及合并后网站如何自动上线。"
---

# 如何给 CS Grad 提 PR

CS Grad 的项目介绍、有用的文档和网站代码都放在 [GitHub 仓库 csms-apply/csgrad](https://github.com/csms-apply/csgrad) 里，欢迎通过 Pull Request（PR）补充项目介绍、纠正过时信息或修复网站问题。

:::tip 只想提交自己的录取结果？
录取结果（DP）不走 PR，直接在网站上填表即可，见 [如何提交 DP](/datapoints-submission-guide)。
:::

## 哪些内容适合提 PR

| 你想做的事 | 改哪里 |
| --- | --- |
| 修改或新增某个项目的介绍 | `docs/` 下的梯度目录（`SSS`、`SS`、`S`、`A+`、`A`、`A-`、`B+`、`B`、`B-`、`C+`），一个项目一个 `.md` 文件 |
| 修改或新增"有用的文档" | `docs/useful_docs/` |
| 加图片 | `static/img/`，在文档里用 `/img/文件名` 引用 |
| 修网站功能或样式 | `src/`（页面在 `src/pages/`） |

只改几个字的话，不用在本地搭环境：在 GitHub 上打开对应文件，点右上角的铅笔按钮，GitHub 会自动帮你 Fork 并创建 PR。

## 第一步：Fork 仓库

1. 打开 [CS Grad 项目仓库](https://github.com/csms-apply/csgrad)，点击右上角的 Fork

![](/img/fork.png)

2. 点击 Create fork，把项目 Fork 到自己的账号下

![](/img/createfork.png)

## 第二步：克隆到本地并新建分支

把下面的 `<你的用户名>` 换成你的 GitHub 用户名：

```bash
git clone https://github.com/<你的用户名>/csgrad.git
cd csgrad
git checkout -b docs/update-cmu-mscs
```

分支名随意，能看出改了什么就行，比如 `docs/update-cmu-mscs`、`fix/tracker-typo`。不要直接在 `main` 上改。

## 第三步：本地预览

需要 Node.js 20 或 22 以上版本（CI 用的是 Node.js 24）。

```bash
npm ci
npm start
```

浏览器会打开 `http://localhost:3000`，改完文件保存后页面会自动刷新。

## 第四步：修改内容

### 项目介绍怎么写

每个项目文件开头是一段 front matter，下面是正文。新增项目时照着同梯度目录里已有的文件写就行：

```md
---
slug: mit-cse
title: "MIT CSE 申请指南：课程与项目体验"
sidebar_label: "MIT CSE"
description: "一两句话概括这个项目，会显示在搜索结果里。"
---

## 项目介绍

## 录取bar 和dp

## 找工情况

## 转博
```

front matter 下面先写一行一级标题（`#` 加项目名），再写上面这几个小节。几点要求：

- 写事实，尽量给出处（官网链接、就业报告、自己的亲身经历）。招生人数、学费、截止日期这类会变的信息，请以官网现行内容为准。
- 录取或找工案例不要写能认出具体某个人的信息（姓名、学号、联系方式等）。
- `slug` 决定页面网址，已有页面的 `slug` 不要改，否则旧链接会失效。

### 改完中文内容后，重新生成繁体版

网站的繁体中文版是由简体内容自动生成的。只要改了 `docs/` 下的文件或页面里的中文文案，就运行：

```bash
npm run generate:traditional
```

然后把 `i18n/zh-Hant/` 下生成出来的改动一并提交。不提交的话 CI 会失败。

英、日、韩、越、西五种语言的翻译在 `i18n/<语言>/` 下。你可以一起改，也可以只改中文，其余语言由维护者补上，在 PR 里说明一下即可。

## 第五步：提交前自查

CI 会在每个 PR 上完整跑一遍构建和测试，所以本地不用全量跑，按改动范围挑着跑就行：

| 改了什么 | 本地跑什么 |
| --- | --- |
| `docs/` 或中文文案 | `npm run generate:traditional`，再跑 `npm run test:traditional` |
| 新增、改名或移动了项目文件 | `npm run test:catalog` |
| 页面或组件（`src/`） | 在浏览器里看一眼改动的页面，再跑 `npm run test:ux` |
| `package.json` 依赖 | `npm run test:dependencies` 和 `npm run audit:dependencies` |

想在本地完整验证一次，可以跑 `npm run build`。注意 CI 要求构建过程**不能有任何 warning**（比如失效的链接），有 warning 就算失败。

## 第六步：提交并开 PR

```bash
git add .
git commit -m "更新 CMU MSCS 的 2027 Fall 截止日期"
git push origin docs/update-cmu-mscs
```

然后打开你 Fork 出来的仓库页面，GitHub 会提示 Compare & pull request，点进去，确认目标是 `csms-apply/csgrad` 的 `main` 分支。

PR 请这样写：

- **标题**：一句话说清改了什么，比如"更新 CMU MSCS 的 2027 Fall 截止日期"。
- **描述**：改了什么、为什么改、信息来源（官网链接或亲身经历）。改了页面的话附一张截图。
- **一个 PR 只做一件事**：改三个不相关的项目，就分三个 PR，这样审起来快，也不会互相卡住。

## PR 之后会发生什么

1. **CI 自动检查**：PR 会触发 `Deploy Docusaurus` 工作流里的检查，包括依赖安全审计、项目目录与旧链接测试、无 warning 构建、繁体内容测试、SEO 检查等。第一次贡献的话，可能要等维护者批准后 CI 才会开始跑。
2. **维护者审阅**：有问题会在 PR 下面留言，你在同一个分支上继续提交即可，PR 会自动更新。
3. **合并与上线**：合并到 `main` 后，CI 会再跑一遍，通过后自动部署到 [csgrad.com](https://csgrad.com/)，一般几分钟内生效。CI 失败的话线上保持旧版本，不会被改坏。

## 许可证

提交 PR 即表示你同意按仓库现有许可证发布你的贡献：

- 网站代码（`src/`、`plugins/`、`scripts/` 及根目录配置文件）：MIT
- 指南内容与图片（`docs/`、`i18n/`、`research/`、`static/`）：CC BY-NC-SA 4.0

## 遇到问题

可以在 [GitHub Issues](https://github.com/csms-apply/csgrad/issues) 提问，也可以到 [Discord](https://discord.gg/g9x4WCX2xz) 或 QQ 群（1039432843）里问。
