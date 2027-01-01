---
slug: /contribute
title: "Cách gửi PR cho CS Grad: từ Fork đến khi được merge và lên trang"
sidebar_label: "Cách gửi PR"
description: "Quy trình đầy đủ để gửi PR cho CS Grad: Fork kho mã, tạo nhánh, xem trước trên máy, cần chạy những kiểm tra nào, viết PR ra sao và trang web tự động cập nhật thế nào sau khi merge."
---

# Cách gửi PR cho CS Grad

Phần giới thiệu chương trình, các tài liệu hữu ích và mã nguồn trang web của CS Grad đều nằm trong [kho mã GitHub csms-apply/csgrad](https://github.com/csms-apply/csgrad). Bạn có thể dùng Pull Request (PR) để bổ sung giới thiệu chương trình, sửa thông tin đã cũ hoặc sửa lỗi của trang web.

:::tip Chỉ muốn gửi kết quả xét tuyển của mình?
Kết quả xét tuyển (DP) không đi qua PR, bạn chỉ cần điền biểu mẫu ngay trên trang web. Xem [Cách gửi DP](/datapoints-submission-guide).
:::

## Nội dung nào phù hợp để gửi PR

| Việc bạn muốn làm | Sửa ở đâu |
| --- | --- |
| Sửa hoặc thêm phần giới thiệu một chương trình | Các thư mục theo hạng trong `docs/` (`SSS`, `SS`, `S`, `A+`, `A`, `A-`, `B+`, `B`, `B-`, `C+`), mỗi chương trình một tệp `.md` |
| Sửa hoặc thêm "Tài liệu hữu ích" | `docs/useful_docs/` |
| Thêm hình ảnh | `static/img/`, trong tài liệu dẫn bằng `/img/tên-tệp` |
| Sửa tính năng hoặc giao diện trang web | `src/` (các trang nằm trong `src/pages/`) |

Nếu chỉ sửa vài chữ thì không cần cài môi trường trên máy: mở tệp tương ứng trên GitHub, bấm nút hình bút chì ở góc trên bên phải, GitHub sẽ tự Fork và tạo PR giúp bạn.

## Bước 1: Fork kho mã

1. Mở [kho mã dự án CS Grad](https://github.com/csms-apply/csgrad), bấm Fork ở góc trên bên phải

![Nút Fork trên kho mã GitHub của CS Grad](/img/en/fork.png)

2. Bấm Create fork để Fork dự án về tài khoản của bạn

![Biểu mẫu Create fork trên GitHub](/img/en/createfork.png)

## Bước 2: Clone về máy và tạo nhánh mới

Thay `<your-username>` bên dưới bằng tên người dùng GitHub của bạn:

```bash
git clone https://github.com/<your-username>/csgrad.git
cd csgrad
git checkout -b docs/update-cmu-mscs
```

Tên nhánh tùy bạn đặt, miễn nhìn vào biết đã sửa gì, ví dụ `docs/update-cmu-mscs`, `fix/tracker-typo`. Đừng sửa trực tiếp trên `main`.

## Bước 3: Xem trước trên máy

Cần Node.js 20 hoặc từ 22 trở lên (CI dùng Node.js 24).

```bash
npm ci
npm start
```

Trình duyệt sẽ mở `http://localhost:3000`. Sau khi sửa và lưu tệp, trang sẽ tự tải lại.

## Bước 4: Sửa nội dung

### Cách viết phần giới thiệu chương trình

Đầu mỗi tệp chương trình là một đoạn front matter, bên dưới là nội dung chính. Khi thêm chương trình mới, cứ viết theo các tệp đã có trong thư mục cùng hạng:

```md
---
slug: mit-cse
title: "Hướng dẫn ứng tuyển MIT CSE: môn học và trải nghiệm chương trình"
sidebar_label: "MIT CSE"
description: "Một hai câu tóm tắt chương trình này, sẽ hiển thị trong kết quả tìm kiếm."
---

# MIT CSE

## Giới thiệu chương trình

## Ngưỡng trúng tuyển và DP

## Tìm việc

## Chuyển lên PhD
```

Vài yêu cầu:

- Viết sự thật và cố gắng nêu nguồn (liên kết trang chính thức, báo cáo việc làm, trải nghiệm của chính bạn). Với những thông tin hay thay đổi như số lượng tuyển, học phí, hạn nộp hồ sơ, hãy lấy theo nội dung hiện hành trên trang chính thức.
- Các trường hợp trúng tuyển hoặc tìm việc không được chứa thông tin giúp nhận ra một người cụ thể (họ tên, mã sinh viên, cách liên hệ, v.v.).
- `slug` quyết định địa chỉ trang. Đừng đổi `slug` của trang đã có, nếu không các liên kết cũ sẽ hỏng.

### Sau khi sửa nội dung tiếng Trung, tạo lại bản phồn thể

Bản tiếng Trung phồn thể của trang web được tạo tự động từ nội dung giản thể. Hễ sửa tệp trong `docs/` hoặc phần chữ tiếng Trung trong các trang thì chạy:

```bash
npm run generate:traditional
```

Sau đó commit luôn những thay đổi được tạo ra trong `i18n/zh-Hant/`. Nếu không commit, CI sẽ báo lỗi.

Bản dịch của năm ngôn ngữ Anh, Nhật, Hàn, Việt, Tây Ban Nha nằm trong `i18n/<mã ngôn ngữ>/`. Bạn có thể sửa cùng lúc, hoặc chỉ sửa tiếng Trung và để người bảo trì bổ sung các ngôn ngữ còn lại, chỉ cần ghi rõ trong PR.

## Bước 5: Tự kiểm tra trước khi gửi

CI sẽ chạy đầy đủ build và test trên mỗi PR, nên trên máy bạn không cần chạy hết, chỉ chọn chạy theo phạm vi thay đổi:

| Đã sửa gì | Chạy gì trên máy |
| --- | --- |
| `docs/` hoặc phần chữ tiếng Trung | `npm run generate:traditional`, rồi chạy `npm run test:traditional` |
| Thêm, đổi tên hoặc di chuyển tệp chương trình | `npm run test:catalog` |
| Trang hoặc component (`src/`) | Xem qua trang đã sửa trong trình duyệt, rồi chạy `npm run test:ux` |
| Dependency trong `package.json` | `npm run test:dependencies` và `npm run audit:dependencies` |

Muốn kiểm tra đầy đủ một lần trên máy thì chạy `npm run build`. Lưu ý CI yêu cầu quá trình build **không được có bất kỳ warning nào** (ví dụ liên kết hỏng), có warning là tính thất bại.

## Bước 6: Commit và mở PR

```bash
git add .
git commit -m "Cập nhật hạn nộp hồ sơ 2027 Fall của CMU MSCS"
git push origin docs/update-cmu-mscs
```

Sau đó mở trang kho mã bạn đã Fork, GitHub sẽ hiện gợi ý Compare & pull request. Bấm vào và kiểm tra đích đến là nhánh `main` của `csms-apply/csgrad`.

PR nên viết như sau:

- **Tiêu đề**: một câu nói rõ đã sửa gì, ví dụ "Cập nhật hạn nộp hồ sơ 2027 Fall của CMU MSCS".
- **Mô tả**: đã sửa gì, vì sao sửa, nguồn thông tin (liên kết trang chính thức hoặc trải nghiệm của chính bạn). Nếu sửa trang thì đính kèm một ảnh chụp màn hình.
- **Mỗi PR chỉ làm một việc**: sửa ba chương trình không liên quan thì tách thành ba PR, như vậy duyệt nhanh hơn và không chặn lẫn nhau.

## Sau khi mở PR sẽ diễn ra những gì

1. **CI tự động kiểm tra**: PR sẽ kích hoạt các bước kiểm tra trong workflow `Deploy Docusaurus`, gồm kiểm tra bảo mật dependency, test danh mục chương trình và liên kết cũ, build không warning, test nội dung phồn thể, kiểm tra SEO, v.v. Nếu đây là lần đầu bạn đóng góp, có thể phải chờ người bảo trì phê duyệt thì CI mới bắt đầu chạy.
2. **Người bảo trì xem xét**: nếu có vấn đề, họ sẽ để lại bình luận dưới PR. Bạn cứ tiếp tục commit trên cùng nhánh đó, PR sẽ tự cập nhật.
3. **Merge và lên trang**: sau khi merge vào `main`, CI chạy lại một lần nữa, nếu đạt thì tự động triển khai lên [csgrad.com](https://csgrad.com/), thường có hiệu lực trong vài phút. Nếu CI thất bại, trang web giữ nguyên bản cũ và không bị hỏng.

## Giấy phép

Gửi PR nghĩa là bạn đồng ý phát hành phần đóng góp của mình theo giấy phép hiện có của kho mã:

- Mã nguồn trang web (`src/`, `plugins/`, `scripts/` và các tệp cấu hình ở thư mục gốc): MIT
- Nội dung hướng dẫn và hình ảnh (`docs/`, `i18n/`, `research/`, `static/`): CC BY-NC-SA 4.0

## Khi gặp vấn đề

Bạn có thể hỏi tại [GitHub Issues](https://github.com/csms-apply/csgrad/issues), hoặc vào [Discord](https://discord.gg/g9x4WCX2xz) hay nhóm QQ (1039432843) để hỏi.
