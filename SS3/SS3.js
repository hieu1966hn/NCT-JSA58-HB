// let a = 0 / 0;
// console.log(a); // kq:

// let b = "hello" * 10;
// console.log(b); // KQ:

// let x = 1 / 0;
// console.log("x: ", x);
// let y = -1 / 0;
// console.log("y: ", y);

////// Toán tử số học: +, -, *, /, %
// console.log(7 % 3); // 1

// ////// Toán tử gán: = => lưu trữ dữ liệu vào biến
// let a = 5;
// ///// Toán tử gán cộng
// a += 5; // => a = a + 5 = 10
// console.log("a: ", a); // KQ: 10

// //// Gán trừ, gán nhân, gán chia
// a -= 3;
// a *= 4;
// a /= 5;
// console.log(a); /// a: 5.6

// a %= 10;
// console.log(a); // a: 5.6

/////////// Toán tử so sánh: <, >, <=, >=, ==, ===, !=
// console.log(3 > 2); // T
// console.log(2 > 3); // F

// console.log(1 == 1); // T
// console.log(1 == "1"); // T - so sánh tương đối (value)
// console.log(1 === "1"); // F - so sánh tuyệt đối (value, KDL)




//////////// Toán tử Logic: and/ or / !
let a = true
let b = false

console.log(a && a && a && b); // false 
console.log(b || b || a || b); // true

console.log(!a); // False
console.log(!b); // True
