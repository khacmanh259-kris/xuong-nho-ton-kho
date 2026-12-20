// Chạy thử phần tính bằng Node.js với dữ liệu mẫu: node test/chay-thu.js
// (CSV mẫu đơn giản, không có dấu phẩy trong ô)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const goc = path.join(__dirname, '..');
const ctx = { module: { exports: {} } };
vm.runInNewContext(fs.readFileSync(path.join(goc, 'apps-script/TonKho.gs'), 'utf8'), ctx);
const { tinhTonKho, CAU_HINH } = ctx.module.exports;

function docCsv(ten) {
  const dong = fs.readFileSync(path.join(goc, 'mau', ten + '.csv'), 'utf8').trim().split(/\r?\n/);
  const td = dong[0].split(',');
  return dong.slice(1).map((l, i) => {
    const o = { _dong: i + 2 };
    l.split(',').forEach((v, j) => { o[td[j]] = v; });
    return o;
  });
}

const kq = tinhTonKho({
  danhMuc: docCsv('DANH_MUC'), nhap: docCsv('NHAP'),
  xuat: docCsv('XUAT'), sanLuong: docCsv('SAN_LUONG')
}, CAU_HINH);
console.log('TONG_HOP'); console.table(kq.tongHop);
console.log('KIEM_TRA'); console.table(kq.loi);
