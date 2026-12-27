//// Cú pháp viết hàm: hàm tính diện tích hình chữ nhật
//// Khởi tạo
// function tinhDienTich(width, height) { // Tham số truyền vào hàm, thay đổi tham số không ảnh hướng tới biến gốc.
//   // camel case
//   // khu vực code trong hàm
//   s = width * height;
//   console.log("Dien tích hình chữ nhật là: ", s); // in ra => dùng được không?
//   // Hàm có giá trị trả về: return (khi return chạy -> hàm dừng luôn)
//   return s;
// }

// /// Gọi hàm để sử dụng
// let w = 5;
// let h = 3;
// let w1 = 10;
// let h1 = 5;
// let w2 = 30;
// let h2 = 15;

// let s = 0;
// s = s + tinhDienTich(w, h);
// s = s + tinhDienTich(w1, h1);
// s = s + tinhDienTich(w2, h2);
// console.log("Tổng diện tích 3 hình chữ nhật là: ", s); /// Cách 1 in ra

// // Cách 2 ngắn gọn hơn.
// console.log(
//   "Tổng diện tích 3 hình chữ nhật là: ",
//   tinhDienTich(5, 3) + tinhDienTich(10, 5) + tinhDienTich(30, 15),
// ); ///

// //// Tính diện tích các hình chữ nhật và + tổng diện tích 3 hình chữ nhật đó.

////// Ví dụ với hàm không có return
// function sayHello() {
//     console.log("Hello World!");
// }

// let a;

// let result = sayHello();
// console.log("result: ", result); //// undefined: Không xác định

// function tinhTong(n) {
//   let s = 0;
//   for (let i = 0; i <= n; i++) {
//     s += i; // mỗi lần lặp là s + i lên
//   }
//   return s;
// }

// console.log(tinhTong(3)); // 1 + 2 + 3
