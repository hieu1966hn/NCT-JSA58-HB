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


///// YC1: in ra phần tử ở vị trí thứ 2 trong mảng "numbers"
// console.log(numbers[2]); 



//////// Thêm, cập nhật, tìm kiếm, xóa (CRUD: Create - Read - Update - Delete)
///// Thêm 1 hoặc nhiều phần tử vào mảng: Array.push(x, y, ....)
fruits.push("banana")
fruits.push("apple", 'grape')
// console.log("fruits: ", fruits); // ['orange', 'watermelon', 'lemon', 'banana', 'apple', 'grape']


///// Read Array -> 3 vòng for trên là xong


/////// Update danh sách: Array.splice(<vị trí bắt đầu>, <xóa ? phần tử>, <Thêm ? phần tử>)
//// Thay "orange" => "mango"
//// C1:
// fruits[0] = "mango"
// console.log("fruits: ", fruits); // ['mango', 'watermelon', 'lemon', 'banana', 'apple', 'grape']

//// C2: 
fruits.splice(0, 1, "mango")
// console.log("fruits: ", fruits); // ['mango', 'watermelon', 'lemon', 'banana', 'apple', 'grape']

//// Thay "watermelon" => "kiwi", "chili pepper"
fruits.splice(1, 1, "kiwi", "chili pepper")
// console.log("fruits: ", fruits); // ['mango', 'kiwi', 'chili pepper', 'lemon', 'banana', 'apple', 'grape']


////// Delete phần tử trong danh sách: Array.splice(<vị trí>, <xóa ? phần tử>)
//// Xóa "lemon" khỏi danh sách
fruits.splice(3, 1)
console.log("fruits: ", fruits); // ['mango', 'kiwi', 'chili pepper', 'banana', 'apple', 'grape']


////// Tìm kiếm phần tử => trả về vị trí trong danh sách
fruits.push("apple")
let vi_tri_muon_tim = fruits.indexOf("apple") // Tìm ra phần tử xuất hiện đầu tiên
console.log("vi_tri_muon_tim: ", vi_tri_muon_tim); 






