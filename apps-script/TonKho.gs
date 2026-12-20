/**
 * Xưởng nhỏ - Tồn kho (Apps Script cho Google Sheets)
 * Tính tồn = tồn đầu + nhập - xuất, báo tồn âm, tồn dưới mức tối thiểu,
 * và lệch giữa sản lượng "Hoàn thiện" với số nhập kho từ "Sản xuất".
 *
 * Các tab cần có (tên và tiêu đề cột ở dòng 1, xem thư mục mau/):
 *   DANH_MUC  : Mã | Tên | ĐVT | Nhóm | Tồn đầu | Tồn tối thiểu
 *   NHAP      : Ngày | Số phiếu | Mã | Số lượng | Nguồn | Ghi chú
 *   XUAT      : Ngày | Số phiếu | Mã | Số lượng | Nơi nhận | Ghi chú
 *   SAN_LUONG : Ngày | Công nhân | Công đoạn | Mã | Số lượng | Số đơn
 * Script tự ghi lại 2 tab: TONG_HOP và KIEM_TRA.
 * MIT License.
 */

var CAU_HINH = {
  CONG_DOAN_HOAN_THIEN: 'Hoàn thiện', // công đoạn cuối, dùng để so với nhập kho
  NGUON_SAN_XUAT: 'Sản xuất'          // giá trị cột Nguồn ở tab NHAP
};

var TIEU_DE = {
  DANH_MUC: ['Mã', 'Tên', 'ĐVT', 'Nhóm', 'Tồn đầu', 'Tồn tối thiểu'],
  NHAP: ['Ngày', 'Số phiếu', 'Mã', 'Số lượng', 'Nguồn', 'Ghi chú'],
  XUAT: ['Ngày', 'Số phiếu', 'Mã', 'Số lượng', 'Nơi nhận', 'Ghi chú'],
  SAN_LUONG: ['Ngày', 'Công nhân', 'Công đoạn', 'Mã', 'Số lượng', 'Số đơn'],
  TONG_HOP: ['Mã', 'Tên', 'ĐVT', 'Tồn đầu', 'Nhập', 'Xuất', 'Tồn cuối', 'Tồn tối thiểu', 'Trạng thái'],
  KIEM_TRA: ['Tab', 'Dòng', 'Mã', 'Lỗi']
};

/* ---------- Menu ---------- */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Tồn kho')
    .addItem('Tính tổng hợp + kiểm tra', 'chayTatCa')
    .addItem('Tạo các tab mẫu (nếu chưa có)', 'taoTabMau')
    .addToUi();
}

function chayTatCa() {
  var ss = SpreadsheetApp.getActive();
  var duLieu = {
    danhMuc: docTab_(ss, 'DANH_MUC'),
    nhap: docTab_(ss, 'NHAP'),
    xuat: docTab_(ss, 'XUAT'),
    sanLuong: docTab_(ss, 'SAN_LUONG')
  };
  var kq = tinhTonKho(duLieu, CAU_HINH);
  ghiTab_(ss, 'TONG_HOP', TIEU_DE.TONG_HOP, kq.tongHop);
  ghiTab_(ss, 'KIEM_TRA', TIEU_DE.KIEM_TRA, kq.loi.length ? kq.loi : [['', '', '', 'Không có lỗi']]);
  ss.toast('Xong: ' + kq.tongHop.length + ' mã, ' + kq.loi.length + ' lỗi/cảnh báo.', 'Tồn kho', 5);
}

function taoTabMau() {
  var ss = SpreadsheetApp.getActive();
  Object.keys(TIEU_DE).forEach(function (ten) {
    if (!ss.getSheetByName(ten)) {
      var sh = ss.insertSheet(ten);
      sh.getRange(1, 1, 1, TIEU_DE[ten].length).setValues([TIEU_DE[ten]]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
  });
}

/* ---------- Đọc / ghi sheet ---------- */

// Trả về mảng object theo tiêu đề dòng 1, kèm số dòng thật (_dong).
function docTab_(ss, ten) {
  var sh = ss.getSheetByName(ten);
  if (!sh) throw new Error('Thiếu tab ' + ten + '. Chạy menu Tồn kho > Tạo các tab mẫu.');
  var v = sh.getDataRange().getValues();
  if (v.length < 2) return [];
  var td = v[0].map(function (x) { return String(x).trim(); });
  var ra = [];
  for (var i = 1; i < v.length; i++) {
    if (v[i].join('') === '') continue; // bỏ dòng trống
    var o = { _dong: i + 1 };
    td.forEach(function (t, j) { o[t] = v[i][j]; });
    ra.push(o);
  }
  return ra;
}

function ghiTab_(ss, ten, tieuDe, dong) {
  var sh = ss.getSheetByName(ten) || ss.insertSheet(ten);
  sh.clearContents();
  sh.getRange(1, 1, 1, tieuDe.length).setValues([tieuDe]).setFontWeight('bold');
  if (dong.length) sh.getRange(2, 1, dong.length, tieuDe.length).setValues(dong);
  sh.setFrozenRows(1);
}

/* ---------- Phần tính (không phụ thuộc Google, test được) ---------- */

function soHoa_(x) {
  if (typeof x === 'number') return x;
  var s = String(x == null ? '' : x).trim();
  if (s === '') return NaN;
  // Chấp nhận 1.234,5 hoặc 1234.5
  if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.');
  return Number(s);
}

function tinhTonKho(duLieu, cauHinh) {
  var loi = [];
  var ma = {};       // mã -> dòng tổng hợp
  var thuTu = [];

  duLieu.danhMuc.forEach(function (r) {
    var m = String(r['Mã'] || '').trim();
    if (!m) { loi.push(['DANH_MUC', r._dong, '', 'Thiếu mã']); return; }
    if (ma[m]) { loi.push(['DANH_MUC', r._dong, m, 'Mã bị trùng trong danh mục']); return; }
    var tonDau = soHoa_(r['Tồn đầu']);
    if (isNaN(tonDau)) tonDau = 0;
    var toiThieu = soHoa_(r['Tồn tối thiểu']);
    ma[m] = { ten: r['Tên'] || '', dvt: r['ĐVT'] || '', tonDau: tonDau, nhap: 0, xuat: 0,
              toiThieu: isNaN(toiThieu) ? '' : toiThieu, nhapSX: 0, hoanThien: 0 };
    thuTu.push(m);
  });

  function duyet(tab, rows, xuLy) {
    rows.forEach(function (r) {
      var m = String(r['Mã'] || '').trim();
      var sl = soHoa_(r['Số lượng']);
      if (!m) { loi.push([tab, r._dong, '', 'Thiếu mã']); return; }
      if (!ma[m]) { loi.push([tab, r._dong, m, 'Mã không có trong DANH_MUC']); return; }
      if (isNaN(sl) || sl <= 0) { loi.push([tab, r._dong, m, 'Số lượng trống, sai hoặc <= 0']); return; }
      xuLy(ma[m], sl, r);
    });
  }

  duyet('NHAP', duLieu.nhap, function (o, sl, r) {
    o.nhap += sl;
    if (String(r['Nguồn'] || '').trim() === cauHinh.NGUON_SAN_XUAT) o.nhapSX += sl;
  });
  duyet('XUAT', duLieu.xuat, function (o, sl) { o.xuat += sl; });
  duyet('SAN_LUONG', duLieu.sanLuong, function (o, sl, r) {
    if (String(r['Công đoạn'] || '').trim() === cauHinh.CONG_DOAN_HOAN_THIEN) o.hoanThien += sl;
  });

  var tongHop = thuTu.map(function (m) {
    var o = ma[m];
    var tonCuoi = o.tonDau + o.nhap - o.xuat;
    var trangThai = 'OK';
    if (tonCuoi < 0) {
      trangThai = 'TỒN ÂM';
      loi.push(['TONG_HOP', '', m, 'Tồn cuối âm: ' + tonCuoi]);
    } else if (o.toiThieu !== '' && tonCuoi <= o.toiThieu) {
      trangThai = 'DƯỚI MỨC TỐI THIỂU';
    }
    if (o.hoanThien !== o.nhapSX) {
      loi.push(['SAN_LUONG', '', m, 'Hoàn thiện ' + o.hoanThien + ' khác nhập kho từ sản xuất ' +
        o.nhapSX + ' (lệch ' + (o.hoanThien - o.nhapSX) + ')']);
    }
    return [m, o.ten, o.dvt, o.tonDau, o.nhap, o.xuat, tonCuoi, o.toiThieu, trangThai];
  });

  return { tongHop: tongHop, loi: loi };
}

// Cho phép chạy thử bằng Node.js (không ảnh hưởng Apps Script).
if (typeof module !== 'undefined') module.exports = { tinhTonKho: tinhTonKho, CAU_HINH: CAU_HINH };
