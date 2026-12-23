---
slug: /contribute
title: "CS Grad에 PR 올리는 방법: Fork부터 병합·배포까지"
sidebar_label: "PR 올리는 방법"
description: "CS Grad에 PR을 올리는 전체 과정: 저장소 Fork, 브랜치 생성, 로컬 미리보기, 실행해야 할 검사, PR 작성법, 병합 후 사이트가 자동으로 배포되는 과정을 안내합니다."
---

# CS Grad에 PR 올리는 방법

CS Grad의 프로그램 소개, 유용한 문서, 사이트 코드는 모두 [GitHub 저장소 csms-apply/csgrad](https://github.com/csms-apply/csgrad)에 있습니다. Pull Request(PR)로 프로그램 소개를 보완하거나, 오래된 정보를 바로잡거나, 사이트 문제를 고쳐 주시면 됩니다.

:::tip 내 합격 결과만 제출하고 싶다면?
합격 결과(DP)는 PR이 아니라 사이트에서 양식을 작성해 제출합니다. [DP 제출 방법](/datapoints-submission-guide)을 참고하세요.
:::

## PR로 올리기 좋은 내용

| 하고 싶은 일 | 수정할 위치 |
| --- | --- |
| 프로그램 소개 수정 또는 추가 | `docs/` 아래의 등급별 디렉터리(`SSS`, `SS`, `S`, `A+`, `A`, `A-`, `B+`, `B`, `B-`, `C+`). 프로그램 하나당 `.md` 파일 하나입니다 |
| "유용한 문서" 수정 또는 추가 | `docs/useful_docs/` |
| 이미지 추가 | `static/img/`. 문서에서는 `/img/파일명`으로 참조합니다 |
| 사이트 기능이나 스타일 수정 | `src/`(페이지는 `src/pages/`) |

몇 글자만 고칠 때는 로컬 환경을 준비할 필요가 없습니다. GitHub에서 해당 파일을 열고 오른쪽 위의 연필 버튼을 누르면 GitHub이 자동으로 Fork하고 PR을 만들어 줍니다.

## 1단계: 저장소 Fork

1. [CS Grad 프로젝트 저장소](https://github.com/csms-apply/csgrad)를 열고 오른쪽 위의 Fork를 클릭합니다

![GitHub 저장소의 Fork 버튼](/img/en/fork.png)

2. Create fork를 클릭해 프로젝트를 내 계정으로 Fork합니다

![GitHub의 Create fork 화면](/img/en/createfork.png)

## 2단계: 로컬에 클론하고 새 브랜치 만들기

아래의 `<your-username>`을 본인의 GitHub 사용자 이름으로 바꾸세요.

```bash
git clone https://github.com/<your-username>/csgrad.git
cd csgrad
git checkout -b docs/update-cmu-mscs
```

브랜치 이름은 자유롭게 정하되, 무엇을 고쳤는지 알 수 있으면 됩니다. 예: `docs/update-cmu-mscs`, `fix/tracker-typo`. `main`에서 직접 수정하지 마세요.

## 3단계: 로컬 미리보기

Node.js 20 또는 22 이상 버전이 필요합니다(CI는 Node.js 24를 사용합니다).

```bash
npm ci
npm start
```

브라우저에서 `http://localhost:3000`이 열리고, 파일을 수정해 저장하면 페이지가 자동으로 새로고침됩니다.

## 4단계: 내용 수정

### 프로그램 소개 작성법

프로그램 파일은 맨 위에 front matter가 있고 그 아래에 본문이 옵니다. 프로그램을 새로 추가할 때는 같은 등급 디렉터리에 있는 기존 파일을 참고해 작성하면 됩니다(`docs/`의 원본 문서는 중국어 간체로 작성합니다).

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

지켜야 할 점:

- 사실을 쓰고, 가능하면 출처(공식 사이트 링크, 취업 보고서, 본인의 직접 경험)를 밝혀 주세요. 모집 인원, 학비, 마감일처럼 바뀌는 정보는 공식 사이트의 현재 내용을 기준으로 합니다.
- 합격 사례나 취업 사례에는 특정인을 알아볼 수 있는 정보(이름, 학번, 연락처 등)를 쓰지 마세요.
- `slug`는 페이지 주소를 결정합니다. 기존 페이지의 `slug`는 바꾸지 마세요. 바꾸면 예전 링크가 깨집니다.

### 중국어 내용을 고친 뒤에는 번체판 다시 생성하기

사이트의 중국어 번체판은 간체 내용에서 자동으로 생성됩니다. `docs/` 아래 파일이나 페이지의 중국어 문구를 고쳤다면 다음을 실행하세요.

```bash
npm run generate:traditional
```

그런 다음 `i18n/zh-Hant/` 아래에 생성된 변경 사항도 함께 커밋합니다. 커밋하지 않으면 CI가 실패합니다.

영어, 일본어, 한국어, 베트남어, 스페인어 다섯 개 언어의 번역은 `i18n/<언어>/` 아래에 있습니다. 함께 고쳐도 되고, 중국어만 고쳐도 됩니다. 나머지 언어는 메인테이너가 보완하니 PR에 그 사실만 적어 주세요.

## 5단계: 제출 전 자체 점검

CI가 모든 PR에서 빌드와 테스트를 전부 실행하므로, 로컬에서 전체를 돌릴 필요는 없습니다. 수정한 범위에 맞춰 골라서 실행하면 됩니다.

| 수정한 내용 | 로컬에서 실행할 것 |
| --- | --- |
| `docs/` 또는 중국어 문구 | `npm run generate:traditional`을 실행한 뒤 `npm run test:traditional` |
| 프로그램 파일 추가, 이름 변경, 이동 | `npm run test:catalog` |
| 페이지 또는 컴포넌트(`src/`) | 브라우저에서 수정한 페이지를 확인한 뒤 `npm run test:ux` |
| `package.json` 의존성 | `npm run test:dependencies`와 `npm run audit:dependencies` |

로컬에서 전체를 한 번 검증하고 싶다면 `npm run build`를 실행하세요. CI는 빌드 과정에 **warning이 하나도 없어야** 통과합니다(예: 깨진 링크). warning이 있으면 실패로 처리됩니다.

## 6단계: 커밋하고 PR 열기

```bash
git add .
git commit -m "更新 CMU MSCS 的 2027 Fall 截止日期"
git push origin docs/update-cmu-mscs
```

그런 다음 Fork한 저장소 페이지를 열면 GitHub이 Compare & pull request를 안내합니다. 클릭해서 들어간 뒤 대상이 `csms-apply/csgrad`의 `main` 브랜치인지 확인하세요.

PR은 다음과 같이 작성해 주세요.

- **제목**: 무엇을 고쳤는지 한 문장으로 씁니다. 예: "CMU MSCS의 2027 Fall 마감일 업데이트".
- **설명**: 무엇을 고쳤는지, 왜 고쳤는지, 정보의 출처(공식 사이트 링크 또는 직접 경험)를 적습니다. 페이지를 고쳤다면 스크린샷을 한 장 첨부합니다.
- **PR 하나에는 한 가지 일만**: 서로 관련 없는 프로그램 세 개를 고친다면 PR도 세 개로 나누세요. 그래야 리뷰가 빠르고 서로 막히지 않습니다.

## PR을 올린 뒤에 일어나는 일

1. **CI 자동 검사**: PR을 올리면 `Deploy Docusaurus` 워크플로의 검사가 실행됩니다. 의존성 보안 감사, 프로그램 목록 및 예전 링크 테스트, warning 없는 빌드, 번체 내용 테스트, SEO 검사 등이 포함됩니다. 처음 기여하는 경우에는 메인테이너가 승인한 뒤에야 CI가 시작될 수 있습니다.
2. **메인테이너 리뷰**: 문제가 있으면 PR 아래에 댓글을 남깁니다. 같은 브랜치에 계속 커밋하면 PR이 자동으로 갱신됩니다.
3. **병합과 배포**: `main`에 병합되면 CI가 한 번 더 실행되고, 통과하면 [csgrad.com](https://csgrad.com/)에 자동으로 배포됩니다. 보통 몇 분 안에 반영됩니다. CI가 실패하면 사이트는 이전 버전을 그대로 유지하므로 망가지지 않습니다.

## 라이선스

PR을 제출하면 저장소의 현행 라이선스에 따라 기여 내용을 공개하는 데 동의한 것으로 봅니다.

- 사이트 코드(`src/`, `plugins/`, `scripts/` 및 루트 디렉터리의 설정 파일): MIT
- 가이드 내용과 이미지(`docs/`, `i18n/`, `research/`, `static/`): CC BY-NC-SA 4.0

## 문제가 생겼다면

[GitHub Issues](https://github.com/csms-apply/csgrad/issues)에 질문을 올리거나, [Discord](https://discord.gg/g9x4WCX2xz) 또는 QQ 그룹(1039432843)에서 물어보세요.
