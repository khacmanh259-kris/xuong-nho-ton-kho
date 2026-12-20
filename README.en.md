# Small Workshop - Inventory on Google Sheets

A free template for small factories to track **stock in, stock out, balance** and **worker output** in Google Sheets. No software to install.

[Tiếng Việt](README.md)

## What it does

| Feature | How |
|---|---|
| Balance per item | Closing = Opening + In − Out |
| Negative stock alert | Items shipped beyond what's on hand get **TỒN ÂM** (negative) |
| Low stock alert | Closing ≤ minimum gets **DƯỚI MỨC TỐI THIỂU** (below minimum) |
| Output vs stock-in check | Compares total of the **Hoàn thiện** (finishing) stage with stock-in whose source is **Sản xuất** (production), flags mismatched items |
| Data entry checks | Unknown codes, duplicate codes, empty or ≤ 0 quantities |

## Tabs

Headers are in Vietnamese (the target users are Vietnamese workshops).

| Tab | Meaning | Columns |
|---|---|---|
| DANH_MUC | Item list | Code, Name, Unit, Group, Opening stock, Minimum stock |
| NHAP | Stock in | Date, Slip no., Code, Qty, Source, Note |
| XUAT | Stock out | Date, Slip no., Code, Qty, Recipient, Note |
| SAN_LUONG | Worker output | Date, Worker, Stage, Code, Qty, Order no. |
| TONG_HOP | Summary (written by script) | Code, Name, Unit, Opening, In, Out, Closing, Minimum, Status |
| KIEM_TRA | Checks (written by script) | Tab, Row, Code, Problem |

Sample CSV files with fake data are in [`mau/`](mau/).

## Quick start

1. Create a new Google Sheet.
2. Open **Extensions > Apps Script**, paste [`apps-script/TonKho.gs`](apps-script/TonKho.gs), save.
3. Reload the sheet, then use menu **Tồn kho > Tạo các tab mẫu** (create template tabs).
4. Enter data (or import the sample CSVs), then run **Tồn kho > Tính tổng hợp + kiểm tra** (compute summary + checks).

## Try it without Google

With Node.js installed:

```
node test/chay-thu.js
```

## Customize

`CAU_HINH` at the top of `TonKho.gs` sets the finishing stage name and the production source value.

## License

MIT.
