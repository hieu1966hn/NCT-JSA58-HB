// let a = 10
// let b = 2

// // Không cần sử dụng cách viết này
// // if (1) {
// //     // Chỉ chạy code trong này nếu điều trả về: true
// //     console.log("Câu điều kiện đang chạy");
// // }

// // Câu lệnh if thiếu: if
// // Câu lệnh if đủ: if - else
// // Câu lệnh điều kiện con bên trong if đủ: if - else if - else

// if (a < b) {
//     console.log("a nhỏ hơn b");
// }
// // Câu điều kiện con
// else if (a == b) {
//     console.log("a bằng b");
// }
// else {
//     console.log("a lớn hơn b");
// }

/**
 * Đề bài: Viết chương trình cho phép nhập tháng đầu n vào
 * => in ra số ngày trong tháng đó là bao nhiêu ngày
 *
 *
 * intput: 12 10 4
 * output: 31 31 30
 */

// let n = Number(prompt("Mời người dùng nhập vào tháng n: ")); // KDL: string
// // console.log("n: ", n);
// // n = Number(n)

// if (n == 1 || n == 3 || n == 5 || n == 7 || n == 8 || n == 10 || n == 12) {
//   console.log(`Tháng ${n} có 31 ngày`);
// } else if (n == 4 || n == 6 || n == 9 || n == 11) {
//   console.log(`Tháng ${n} có 30 ngày`);
// } else if (n == 2) {
//   console.log(`Tháng ${n} có 28 ngày`);
// } else {
//   console.log(`Tháng n nhập vào không hợp lệ`);
// }

/////// Vòng lặp

///// for(): biết trước số lần lặp
// for (let i = 1; i <= 100; i++){
//     console.log("Lần lặp thứ", i);
// }

///// While(): không biết trước số lần lặp
// let i = 1
// while (i <= 50) {
//     console.log(i);
//     i++
// }

///// do while():
// let i = 1;
// do {
//   console.log(i);
//   i++;
// } while (i <= 50);



///// Thực hành bài tập
let n
do {
    n = Number(prompt("Mời người dùng nhập vào số n: ")); // KDL: string
}
while (n <= 0)
console.log(`${n} là số dương`);