# Hướng dẫn cài đặt từng bước

Mất khoảng 10 phút. Chỉ cần tài khoản Google.

## Bước 1. Tạo file

1. Vào Google Drive, bấm **Mới > Google Trang tính**.
2. Đặt tên, ví dụ `Tồn kho Xưởng A`.

## Bước 2. Dán Apps Script

1. Trong sheet, bấm **Tiện ích mở rộng > Apps Script**.
2. Xóa hết nội dung có sẵn trong `Code.gs`.
3. Mở file [`apps-script/TonKho.gs`](../apps-script/TonKho.gs), chép toàn bộ, dán vào.
4. Bấm biểu tượng **Lưu**.

## Bước 3. Tạo các tab

1. Quay lại sheet, tải lại trang (F5). Trên thanh menu sẽ có thêm **Tồn kho**.
2. Bấm **Tồn kho > Tạo các tab mẫu (nếu chưa có)**.
3. Lần đầu Google hỏi quyền: bấm **Tiếp tục**, chọn tài khoản, bấm **Cho phép**. Script chỉ đọc và ghi trong chính file này.

## Bước 4. Nhập dữ liệu

Cách 1, gõ tay theo tiêu đề cột ở dòng 1 mỗi tab.

Cách 2, nhập file mẫu trong thư mục `mau/`:

1. Mở tab cần nhập, ví dụ `NHAP`.
2. Bấm **Tệp > Nhập > Tải lên**, chọn `mau/NHAP.csv`.
3. Chọn **Thay thế trang tính hiện tại**, bấm **Nhập dữ liệu**.

Lưu ý khi nhập:

| Cột | Quy tắc |
|---|---|
| Mã | Phải có trong tab DANH_MUC |
| Số lượng | Số lớn hơn 0 |
| Nguồn (tab NHAP) | Ghi đúng `Sản xuất` nếu hàng do xưởng làm ra |
| Công đoạn (tab SAN_LUONG) | Công đoạn cuối ghi đúng `Hoàn thiện` |

## Bước 5. Tính tồn

Bấm **Tồn kho > Tính tổng hợp + kiểm tra**.

- Tab **TONG_HOP**: tồn từng mã và trạng thái.
- Tab **KIEM_TRA**: các dòng nhập sai, mã tồn âm, mã lệch sản lượng với nhập kho.

Mỗi lần nhập thêm, bấm lại menu này. Hai tab trên được ghi lại từ đầu, đừng gõ tay vào đó.

## Tự chạy mỗi sáng (tùy chọn)

1. Trong Apps Script, bấm biểu tượng đồng hồ **Trình kích hoạt**.
2. **Thêm trình kích hoạt**: hàm `chayTatCa`, nguồn **Theo thời gian**, **Hằng ngày**, chọn giờ.

## Sang tháng mới

1. Tạo bản sao file (**Tệp > Tạo bản sao**).
2. Ở bản mới, chép cột **Tồn cuối** của TONG_HOP sang cột **Tồn đầu** của DANH_MUC (dán giá trị).
3. Xóa dữ liệu các tab NHAP, XUAT, SAN_LUONG (giữ dòng tiêu đề).
