---
slug: /contribute
title: "如何給 CS Grad 提 PR：從 Fork 到合併上線"
sidebar_label: "如何提 PR"
description: "給 CS Grad 提 PR 的完整流程：Fork 倉庫、建分支、本地預覽、要跑哪些檢查、PR 怎麼寫，以及合併後網站如何自動上線。"
---

# 如何給 CS Grad 提 PR {#如何给-cs-grad-提-pr}

CS Grad 的項目介紹、有用的文檔和網站代碼都放在 [GitHub 倉庫 csms-apply/csgrad](https://github.com/csms-apply/csgrad) 裡，歡迎通過 Pull Request（PR）補充項目介紹、糾正過時信息或修復網站問題。

:::tip 只想提交自己的錄取結果？
錄取結果（DP）不走 PR，直接在網站上填表即可，見 [如何提交 DP](/datapoints-submission-guide)。
:::

## 哪些內容適合提 PR {#哪些内容适合提-pr}

| 你想做的事 | 改哪裡 |
| --- | --- |
| 修改或新增某個項目的介紹 | `docs/` 下的梯度目錄（`SSS`、`SS`、`S`、`A+`、`A`、`A-`、`B+`、`B`、`B-`、`C+`），一個項目一個 `.md` 文件 |
| 修改或新增"有用的文檔" | `docs/useful_docs/` |
| 加圖片 | `static/img/`，在文檔裡用 `/img/文件名` 引用 |
| 修網站功能或樣式 | `src/`（頁面在 `src/pages/`） |

只改幾個字的話，不用在本地搭環境：在 GitHub 上打開對應文件，點右上角的鉛筆按鈕，GitHub 會自動幫你 Fork 並創建 PR。

## 第一步：Fork 倉庫 {#第一步fork-仓库}

1. 打開 [CS Grad 項目倉庫](https://github.com/csms-apply/csgrad)，點擊右上角的 Fork

![](/img/fork.png)

2. 點擊 Create fork，把項目 Fork 到自己的賬號下

![](/img/createfork.png)

## 第二步：克隆到本地並新建分支 {#第二步克隆到本地并新建分支}

把下面的 `<你的用户名>` 換成你的 GitHub 用戶名：

```bash
git clone https://github.com/<你的用户名>/csgrad.git
cd csgrad
git checkout -b docs/update-cmu-mscs
```

分支名隨意，能看出改了什麼就行，比如 `docs/update-cmu-mscs`、`fix/tracker-typo`。不要直接在 `main` 上改。

## 第三步：本地預覽 {#第三步本地预览}

需要 Node.js 20 或 22 以上版本（CI 用的是 Node.js 24）。

```bash
npm ci
npm start
```

瀏覽器會打開 `http://localhost:3000`，改完文件保存後頁面會自動刷新。

## 第四步：修改內容 {#第四步修改内容}

### 項目介紹怎麼寫 {#项目介绍怎么写}

每個項目文件開頭是一段 front matter，下面是正文。新增項目時照著同梯度目錄裡已有的文件寫就行：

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

front matter 下面先寫一行一級標題（`#` 加項目名），再寫上面這幾個小節。幾點要求：

- 寫事實，儘量給出處（官網鏈接、就業報告、自己的親身經歷）。招生人數、學費、截止日期這類會變的信息，請以官網現行內容為準。
- 錄取或找工案例不要寫能認出具體某個人的信息（姓名、學號、聯繫方式等）。
- `slug` 決定頁面網址，已有頁面的 `slug` 不要改，否則舊鏈接會失效。

### 改完中文內容後，重新生成繁體版 {#改完中文内容后重新生成繁体版}

網站的繁體中文版是由簡體內容自動生成的。只要改了 `docs/` 下的文件或頁面裡的中文文案，就運行：

```bash
npm run generate:traditional
```

然後把 `i18n/zh-Hant/` 下生成出來的改動一併提交。不提交的話 CI 會失敗。

英、日、韓、越、西五種語言的翻譯在 `i18n/<语言>/` 下。你可以一起改，也可以只改中文，其餘語言由維護者補上，在 PR 裡說明一下即可。

## 第五步：提交前自查

CI 會在每個 PR 上完整跑一遍構建和測試，所以本地不用全量跑，按改動範圍挑著跑就行：

| 改了什麼 | 本地跑什麼 |
| --- | --- |
| `docs/` 或中文文案 | `npm run generate:traditional`，再跑 `npm run test:traditional` |
| 新增、改名或移動了項目文件 | `npm run test:catalog` |
| 頁面或組件（`src/`） | 在瀏覽器裡看一眼改動的頁面，再跑 `npm run test:ux` |
| `package.json` 依賴 | `npm run test:dependencies` 和 `npm run audit:dependencies` |

想在本地完整驗證一次，可以跑 `npm run build`。注意 CI 要求構建過程**不能有任何 warning**（比如失效的鏈接），有 warning 就算失敗。

## 第六步：提交併開 PR {#第六步提交并开-pr}

```bash
git add .
git commit -m "更新 CMU MSCS 的 2027 Fall 截止日期"
git push origin docs/update-cmu-mscs
```

然後打開你 Fork 出來的倉庫頁面，GitHub 會提示 Compare & pull request，點進去，確認目標是 `csms-apply/csgrad` 的 `main` 分支。

PR 請這樣寫：

- **標題**：一句話說清改了什麼，比如"更新 CMU MSCS 的 2027 Fall 截止日期"。
- **描述**：改了什麼、為什麼改、信息來源（官網鏈接或親身經歷）。改了頁面的話附一張截圖。
- **一個 PR 只做一件事**：改三個不相關的項目，就分三個 PR，這樣審起來快，也不會互相卡住。

## PR 之後會發生什麼 {#pr-之后会发生什么}

1. **CI 自動檢查**：PR 會觸發 `Deploy Docusaurus` 工作流裡的檢查，包括依賴安全審計、項目目錄與舊鏈接測試、無 warning 構建、繁體內容測試、SEO 檢查等。第一次貢獻的話，可能要等維護者批准後 CI 才會開始跑。
2. **維護者審閱**：有問題會在 PR 下面留言，你在同一個分支上繼續提交即可，PR 會自動更新。
3. **合併與上線**：合併到 `main` 後，CI 會再跑一遍，通過後自動部署到 [csgrad.com](https://csgrad.com/)，一般幾分鐘內生效。CI 失敗的話線上保持舊版本，不會被改壞。

## 許可證 {#许可证}

提交 PR 即表示你同意按倉庫現有許可證發佈你的貢獻：

- 網站代碼（`src/`、`plugins/`、`scripts/` 及根目錄配置文件）：MIT
- 指南內容與圖片（`docs/`、`i18n/`、`research/`、`static/`）：CC BY-NC-SA 4.0

## 遇到問題 {#遇到问题}

可以在 [GitHub Issues](https://github.com/csms-apply/csgrad/issues) 提問，也可以到 [Discord](https://discord.gg/g9x4WCX2xz) 或 QQ 群（1039432843）裡問。
