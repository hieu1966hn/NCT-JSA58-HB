////// Bài 4: Danh sách  - Array

////// Khởi tạo danh sách
let fruits = ["orange", "watermelon", "lemon"]; // list hoa quả
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let mixArray = [fruits, numbers];

// console.log(fruits);
// console.log(numbers);
// console.log(mixArray);

////// Array: tính từ vị trí thứ 0

////// Đếm số phần tử trong Array: Array.length
console.log(fruits.length); // 3 

/////// Duyệt danh sách - Array: for
//// C1: for truyền thống
// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }

//// C2: for in
// for (let x in fruits) { // Dùng để lấy ra vị trí phần tử trong danh sách
//     console.log(x); // 0 1 2 
//     console.log(fruits[x]); // "orange" "watermelon" "lemon"
// }

//// C2: for of
// for (let y of fruits) { // Lấy trực tiếp giá trị trong Array
//     console.log(y); // "orange" "watermelon" "lemon"
// }


