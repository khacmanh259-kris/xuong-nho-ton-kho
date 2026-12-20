# Xưởng nhỏ - Tồn kho trên Google Sheets

Mẫu miễn phí giúp xưởng sản xuất nhỏ theo dõi **nhập, xuất, tồn** và **sản lượng công nhân** ngay trên Google Sheets, không cần cài phần mềm.

[English](README.en.md)

## Làm được gì

| Việc | Cách làm |
|---|---|
| Tính tồn từng mã | Tồn cuối = Tồn đầu + Nhập − Xuất |
| Báo tồn âm | Mã nào xuất quá số có, trạng thái là **TỒN ÂM** |
| Báo sắp hết | Tồn cuối ≤ tồn tối thiểu, trạng thái là **DƯỚI MỨC TỐI THIỂU** |
| Đối chiếu sản lượng với nhập kho | So tổng công đoạn **Hoàn thiện** với số nhập kho có nguồn **Sản xuất**, báo mã nào lệch |
| Bắt lỗi nhập liệu | Mã không có trong danh mục, mã trùng, số lượng trống hoặc ≤ 0 |

## Các tab

| Tab | Ai nhập | Cột |
|---|---|---|
| DANH_MUC | Người quản lý | Mã, Tên, ĐVT, Nhóm, Tồn đầu, Tồn tối thiểu |
| NHAP | Thủ kho | Ngày, Số phiếu, Mã, Số lượng, Nguồn, Ghi chú |
| XUAT | Thủ kho | Ngày, Số phiếu, Mã, Số lượng, Nơi nhận, Ghi chú |
| SAN_LUONG | Thống kê | Ngày, Công nhân, Công đoạn, Mã, Số lượng, Số đơn |
| TONG_HOP | Script tự ghi | Mã, Tên, ĐVT, Tồn đầu, Nhập, Xuất, Tồn cuối, Tồn tối thiểu, Trạng thái |
| KIEM_TRA | Script tự ghi | Tab, Dòng, Mã, Lỗi |

File mẫu (dữ liệu giả) ở thư mục [`mau/`](mau/).

## Bắt đầu nhanh

1. Tạo Google Sheet mới.
2. Vào **Tiện ích mở rộng > Apps Script**, dán nội dung [`apps-script/TonKho.gs`](apps-script/TonKho.gs), lưu.
3. Mở lại sheet, chọn menu **Tồn kho > Tạo các tab mẫu**.
4. Nhập dữ liệu (hoặc nhập file CSV mẫu), rồi chọn **Tồn kho > Tính tổng hợp + kiểm tra**.

Hướng dẫn từng bước có hình dung rõ hơn: [`docs/huong-dan-cai-dat.md`](docs/huong-dan-cai-dat.md).

## Chạy thử không cần Google

Có Node.js thì chạy:

```
node test/chay-thu.js
```

Kết quả mẫu: SP003 bị **TỒN ÂM** (−3), SP001 **DƯỚI MỨC TỐI THIỂU**, SP002 lệch sản lượng 2.

## Tùy chỉnh

Đầu file `TonKho.gs` có `CAU_HINH`: đổi tên công đoạn cuối (mặc định `Hoàn thiện`) và giá trị nguồn sản xuất (mặc định `Sản xuất`) cho khớp xưởng của bạn.

## Giấy phép

MIT. Dùng, sửa, chia sẻ thoải mái.
