# Sổ Trọ

Ứng dụng quản lý phòng trọ cho thuê, dùng trên điện thoại. Một chủ trọ quản lý được nhiều khu trọ, mỗi khu có bảng giá và mẫu phòng riêng.

- **iPhone:** mở bản web (GitHub Pages) bằng Safari, chọn Chia sẻ › Thêm vào màn hình chính.
- **Android:** cài app [SoTro.apk](https://github.com/ThangHeTanTy/HePhongTro/releases/latest/download/SoTro.apk). Xem [android/README.md](android/README.md).

## Tính năng

- **Nhiều khu trọ:** tạo khu, tự đánh số phòng theo tầng (101, 102, 201…) hoặc liên tiếp (1, 2, 3…).
- **Mô hình 3D phòng:** nhập rộng, dài, cao trần, cửa ra vào (trái, giữa, phải hoặc cửa cuốn kiot), gác lửng, cầu thang (có hoặc không lan can), nhà vệ sinh (vị trí và hướng cửa), cửa sổ tầng dưới và trên gác (chọn tường), bàn bếp (dài, rộng, cao, tường đặt), máy lạnh (tầng, tường, công suất). Mô hình vẽ lại ngay khi chỉnh, khung 3D được ghim khi cuộn. App cảnh báo khi các thứ chồng lên nhau, chắn lối đi hoặc quá thấp.
- **Thiết kế dùng chung:** ngoài *Mẫu chung*, tạo thêm thiết kế có tên (vd. *Kiot mặt tiền*), chọn nhiều phòng để dùng chung; sửa thiết kế thì các phòng đó đổi theo. Phòng vẫn có thể có kích thước riêng.
- **Sơ đồ dãy trọ 3D:** dựng cả khu từ các phòng: chọn phòng kiot quay mặt ra đường; kiểu *một dãy* (lối đi và cửa các phòng phía sau nằm bên trái hoặc bên phải kiot) hoặc *hai dãy* quay cửa vào nhau với hành lang giữa; độ rộng lối đi; phòng tầng trên xếp chồng lên. Có mặt tiền, chiều sâu tổng.
- **Người thuê:** họ tên, ngày dọn vào, số người, người ở cùng, chỉ số điện và nước lúc vào, tiền cọc, ngày trả phòng (cảnh báo khi sắp tới hạn).
- **Tính tiền hàng tháng:** chốt số điện, nước giếng, nước máy; tiền rác, wifi, phí khác; nợ chuyển kỳ; tính tiền phòng theo ngày ở tháng đầu.
- **Tính lại hóa đơn** theo từng phòng hoặc cả khu khi đổi giá, có xem trước chênh lệch.
- **Giá điện đúng quy định cho người thuê trọ** (Bảng giá dịch vụ › Điện), có biểu giá mới từ 01/11/2026:
  - *Giá bậc 2* (mặc định): áp giá bậc 101–200 kWh gồm thuế GTGT cho toàn bộ số điện, dùng khi hợp đồng dưới 12 tháng và chưa kê khai đủ số người (Thông tư 60/2025/TT-BCT);
  - *Bậc thang*: theo số người ở, 4 người một định mức;
  - *Tự nhập*: cảnh báo khi cao hơn giá bậc 2. Phòng kinh doanh (kiot) có giá điện riêng.
  - Biểu giá và thuế GTGT sửa được khi Nhà nước đổi giá. Tab Thu chi báo khi tổng tiền điện thu của các phòng cao hơn hóa đơn điện lực.
- **Sổ doanh thu và thuế:** cộng doanh thu cả năm của mọi khu (tách riêng điện nước thu hộ), so với ngưỡng 1 tỷ đồng, nhắc thông báo doanh thu trước 31/01, xuất sổ mẫu S1a-HKD (Excel).
- **Lưu trú, tạm trú:** ghi ngày khai báo và hạn tạm trú của từng người, kể cả người ở cùng; nhắc người chưa khai báo và sắp hết hạn.
- **Thu tiền từng lần:** ngày, số tiền, tiền mặt hay chuyển khoản; ảnh biên nhận cho mỗi lần thu.
- **Gửi hóa đơn, nhắc nợ:** danh sách phòng chưa đóng đủ, gửi lần lượt ảnh hóa đơn kèm lời nhắn qua Zalo, Messenger bằng bảng chia sẻ của điện thoại; ghi nhớ phòng đã gửi.
- **Khóa app bằng mã PIN** (ngoài Claude): 4–6 số, có mã cứu hộ, chờ lâu dần khi nhập sai. Chỉ khóa màn hình app, không mã hóa dữ liệu.
- **Ảnh đồng hồ điện, nước:** chụp ảnh hoặc chọn ảnh có sẵn trong máy cho từng đồng hồ. Ảnh được lưu làm bằng chứng, kèm trong ảnh hóa đơn, xem, lưu về máy hoặc xóa được.
- **Chốt số bằng ảnh:** đi lần lượt từng phòng (chụp, kiểm số, *Lưu, tiếp*), hoặc chọn một lúc nhiều ảnh đã chụp sẵn để app gán lần lượt theo thứ tự phòng.
- **Tự đọc số trên ảnh** và điền sẵn vào ô *Chỉ số mới*, bạn so với ảnh rồi bấm lưu. Cách đọc (Thiết lập › Đọc số trên ảnh):
  - trong app Claude: Claude đọc;
  - nếu đã nhập khóa Claude API: gọi Claude (`claude-opus-5-5`) thẳng từ trình duyệt, chính xác, có tính phí theo tài khoản Anthropic;
  - còn lại: bộ đọc chữ [Tesseract.js](https://github.com/naptha/tesseract.js) chạy trên máy, miễn phí, chọn số hợp lý theo số cũ và mức dùng trung bình, cần so kỹ.
- **Xuất Excel** tiền điện, tiền nước, tổng hợp và thu chi; **ảnh hóa đơn** có mã VietQR cho từng phòng; ảnh sao kê công nợ.
- **Trang người thuê** (khi chạy trên Claude): người thuê nhập mã phòng để xem hóa đơn, mã QR và báo hỏng hóc.
- **Giấy tờ (.docx):** hợp đồng thuê phòng, tờ khai thay đổi thông tin cư trú (mẫu CT01, Thông tư 53/2025/TT-BCA), biên bản bàn giao phòng.
- **Thu chi:** chi phí, lãi tạm tính, biểu đồ 6 tháng, đối chiếu đồng hồ điện, nước tổng với tổng các phòng để phát hiện hao hụt; báo phòng dùng điện bất thường.
- **Sao lưu và khôi phục** (khi chạy ngoài Claude, dữ liệu nằm trên máy):
  - **Google Drive của chủ trọ:** dán một đoạn Google Apps Script (`src/drive-script.gs`, app chép sẵn kèm mật mã riêng) vào script.google.com và triển khai. App tự sao lưu dữ liệu sau mỗi lần thay đổi (cách nhau ít nhất 10 phút) và mỗi ngày; ảnh đồng hồ chỉ tải lên một lần. Drive giữ 20 bản mới nhất và mỗi ngày một bản trong 90 ngày. Cài lại app, đổi máy hay lỡ xóa dữ liệu web: dán *mã kết nối* để chọn bản và khôi phục, kèm ảnh.
  - **App Android tự lưu** mỗi ngày một tệp .zip (dữ liệu và ảnh 2 tháng gần nhất) vào *Tải xuống › SoTro › SaoLuuTuDong*, giữ 5 bản; tệp còn lại sau khi gỡ app (Android 10 trở lên).
  - **Nhắc** trên Tổng quan khi quá 7 ngày chưa sao lưu ra ngoài máy.
  - Mở app với dữ liệu mẫu (vừa cài lại) có nút **Khôi phục dữ liệu cũ**.
- **Nhắc việc:** ngày chốt số, hạn thu tiền, hết hạn hợp đồng; thêm vào Google Calendar.

## Cấu trúc

```
src/shell.html    Khung trang: tiêu đề, phông chữ, các vùng hiển thị
src/styles.css    Giao diện (sáng và tối)
src/app.js        Toàn bộ logic: dữ liệu, tính tiền, 3D, xuất tệp, trang người thuê
src/drive-script.gs  Google Apps Script sao lưu lên Drive của chủ trọ (build.mjs nhúng vào app)
build.mjs         Gộp src/ thành tệp HTML hoàn chỉnh
test/             Kiểm tra phần tính tiền, chạy tự động trước khi đóng gói APK
index.html        Bản đã đóng gói, chạy trực tiếp trên trình duyệt (tạo bởi build.mjs)
dist/sotro-artifact.html  Bản đã đóng gói để đăng lên Claude (tạo bởi build.mjs)
docs/nhac-viec.md Nội dung tác vụ nhắc việc hằng ngày trên Claude
android/          App Android: WebView chạy index.html, đóng gói APK bằng GitHub Actions
```

Thư viện tải từ cdnjs khi cần: three.js r128 (3D), SheetJS 0.18.5 (Excel), JSZip 3.10.1 (tệp nén, .docx), qrcode-generator 1.4.4 (VietQR). Từ jsDelivr khi tự đọc số ngoài Claude: Tesseract.js 7.0.0 (cùng tesseract.js-core 7.0.0 và dữ liệu chữ `@tesseract.js-data/eng` 1.0.0), `@anthropic-ai/sdk` 1.3.0 (chỉ khi có khóa API).

## Chạy

Cần Node.js 18 trở lên để đóng gói (không cần `npm install`).

```bash
node build.mjs
```

Kiểm tra phần tính tiền:

```bash
node --test test/*.test.mjs
```

Sau đó mở `index.html` bằng trình duyệt, hoặc bật GitHub Pages cho nhánh `main` để dùng trên điện thoại (Thêm vào màn hình chính).

### Hai cách chạy

| | Trên Claude (artifact) | Trình duyệt / GitHub Pages |
|---|---|---|
| Lưu dữ liệu | Theo tài khoản Claude, mở máy khác vẫn thấy | Trong trình duyệt của máy đó, nên sao lưu ra tệp định kỳ (*Sao lưu kèm ảnh đồng hồ* để giữ cả ảnh) |
| Chụp, tải ảnh đồng hồ | Có, ảnh lưu theo tài khoản Claude | Có, ảnh lưu trên máy đó (IndexedDB) |
| Tự đọc số trên ảnh đồng hồ | Có (Claude) | Có: bộ đọc trên máy (miễn phí), hoặc Claude API nếu nhập khóa |
| Trang người thuê, báo hỏng | Có | Không |
| Nhắc qua thông báo điện thoại | Có (tác vụ hằng ngày) | Dùng nút thêm vào Google Calendar |
| Mô hình 3D, tính tiền, Excel, ảnh hóa đơn, giấy tờ, thu chi | Có | Có |

Khi chạy trên Claude, app dùng các khả năng `db`, `user`, `downloads`, `sample` (đọc ảnh) và `assets` (lưu ảnh) qua `window.claude.use(...)`. Ngoài Claude các khả năng này không có, app tự chuyển sang lưu trong trình duyệt và tải tệp trực tiếp.

## Cập nhật bản trên Claude

Sửa trong `src/`, chạy `node build.mjs`, rồi đăng lại `dist/sotro-artifact.html` lên đúng artifact cũ để giữ link và dữ liệu. Khai báo khả năng khi đăng:

```json
{
  "db": {"rules": [
    {"path": "portal", "read": "view", "write": "owner"},
    {"path": "reports", "read": "owner", "write": "owner"},
    {"path": "reports/{self}", "read": "interact", "write": "interact"}
  ]},
  "user": {}, "downloads": true, "sample": {"images": true}, "assets": {}
}
```

## Lưu ý

- Mẫu hợp đồng chỉ để tham khảo, không thay cho tư vấn pháp lý.
- Tờ khai CT01 trong app là mẫu cũ (Thông tư 53/2025). Từ 01/7/2026 biểu mẫu cư trú đã thay theo Thông tư 116/2026/TT-BCA: đăng ký trên VNeID hoặc lấy mẫu mới tại nơi nộp.
- Giá điện, ngưỡng thuế, mức phạt trong app lấy theo quy định năm 2026. Khi Nhà nước đổi giá điện: thêm biểu giá mới vào đầu `ELEC_TARIFFS` trong `src/app.js`, hoặc sửa ngay trong app ở Bảng giá › Biểu giá điện. Thuế GTGT 8% của điện có hiệu lực đến hết 31/12/2026.
- Quét thử mã VietQR bằng app ngân hàng trước khi gửi hóa đơn cho người thuê.
- Mô hình 3D là mô hình khối để hình dung bố trí, không thay bản vẽ thi công.
- Trên iPhone, hãy dùng app từ biểu tượng ngoài màn hình chính (Thêm vào màn hình chính). Nếu chỉ mở trong tab Safari, Safari có thể xóa dữ liệu và ảnh của trang sau 7 ngày không mở.
