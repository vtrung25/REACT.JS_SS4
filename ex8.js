"use strict";
function tinhTongDonHang(donHang) {
    return donHang.danhSachMucHang.reduce((tong, muc) => {
        return tong + muc.sanPham.donGia * muc.soLuong;
    }, 0);
}
function inDonHang(donHang) {
    console.log(`Đơn hàng: #${donHang.maDonHang}`);
    console.log(`Khách hàng: ${donHang.tenKhachHang}`);
    console.log(`Sản phẩm:`);
    donHang.danhSachMucHang.forEach(muc => {
        let { tenSanPham, donGia } = muc.sanPham;
        let soLuong = muc.soLuong;
        let thanhTien = donGia * soLuong;
        console.log(`- ${tenSanPham} × ${soLuong} → ${thanhTien.toLocaleString()} VND`);
    });
    let tongTien = tinhTongDonHang(donHang);
    console.log(`Tổng cộng: ${tongTien.toLocaleString()} VND`);
    if (donHang.ghiChu) {
        console.log(`Ghi chú: ${donHang.ghiChu}`);
    }
}
let aoSoMi = {
    maSanPham: "SP001",
    tenSanPham: "Áo sơ mi",
    donGia: 250000
};
let quanTay = {
    maSanPham: "SP002",
    tenSanPham: "Quần tây",
    donGia: 400000
};
let donHangMau = {
    maDonHang: "ORD001",
    tenKhachHang: "Viet Trung",
    danhSachMucHang: [
        { sanPham: aoSoMi, soLuong: 2 },
        { sanPham: quanTay, soLuong: 1 }
    ],
    ghiChu: "Trả bằng tiền mặt và giao sau 19h"
};
inDonHang(donHangMau);
