// Bài thi CSE122: viết JavaScript tại đây.
const sanPham = [
  {
    ten: "Laptop Pro 14",
    gia: 16990000,
    moTa: "Hiệu năng mạnh mẽ, thiết kế mỏng nhẹ.",
    anh: "item-01.jpg",
  },
  {
    ten: "Smartphone Pro",
    gia: 21990000,
    moTa: "Camera 48 MP, màn hình sắc nét.",
    anh: "item-02.jpg",
  },
  {
    ten: "Tai nghe Wireless",
    gia: 2990000,
    moTa: "Âm thanh chất lượng, chống ồn tốt.",
    anh: "item-03.jpg",
  },
];
let gio = [];
const lay = (s) => document.querySelector(s);
const tien = (n) => n.toLocaleString("vi-VN") + " đ";
lay("#ds").innerHTML = sanPham
  .map(
    (sp, i) => `<div class="the">
  <img src="assets/images/${sp.anh}" alt="${sp.ten}">
  <h3>${sp.ten}</h3><p>${sp.moTa}</p><p class="gia">${tien(sp.gia)}</p>
  <button class="btn btn-primary" onclick="them(${i})">Thêm vào giỏ</button></div>`,
  )
  .join("");

function hienGio() {
  lay("#bang").innerHTML = gio
    .map(
      (sp, i) => `<tr><td>${sp.ten}</td><td>${tien(sp.gia)}</td>
    <td><button onclick="doi(${i}, -1)">-</button> ${sp.sl} <button onclick="doi(${i}, 1)">+</button></td>
    <td>${tien(sp.gia * sp.sl)}</td><td><button onclick="xoa(${i})">Xóa</button></td></tr>`,
    )
    .join("");
  lay("#soLuong").textContent = gio.reduce((t, sp) => t + sp.sl, 0);
  lay("#tong").textContent = tien(gio.reduce((t, sp) => t + sp.gia * sp.sl, 0));
}
function them(i) {
  const co = gio.find((x) => x.ten === sanPham[i].ten);
  co ? co.sl++ : gio.push({ ...sanPham[i], sl: 1 });
  hienGio();
}
function doi(i, n) {
  gio[i].sl = Math.max(1, gio[i].sl + n);
  hienGio();
}
function xoa(i) {
  gio.splice(i, 1);
  hienGio();
}
lay("#xoaHet").onclick = () => {
  gio = [];
  hienGio();
};
lay("#datHang").onsubmit = (e) => {
  e.preventDefault();
  lay("#thongBao").textContent = gio.length
    ? "Đặt hàng thành công!"
    : "Giỏ hàng trống.";
};
