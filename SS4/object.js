/////// Khởi tạo một object
let Hieu = {
  // Khai báo các thuộc tính
  name: "Trung Hiếu",
  cccd: "001032093209320",
  country: "Viet Nam",
  gender: "male",
  age: 27,
  school: "MindX School",
  hobbies: ["coding", "reading", "swimming"],
  specialty: ["Multi Task", "Best high score CS2"],

  // Khai báo các phương thức
};

////// Truy xuất object: lấy ra tên, tuổi
// console.log(Hieu.name);
// console.log(Hieu["age"]);

/////// CRUD với Object
//// C - Create & U - Update
Hieu["hair"] = "Black" // Nếu chưa key này -> tự động thêm key. Nếu có rồi -> tự động cập nhật

//// R - Read: Duyệt object
for (let key in Hieu) {
  console.log(key); /// in ra toàn bộ các key của object Hieu
}

//// D - Delete object
delete Hieu["hair"]
console.log(Hieu); // Không còn thuộc tính đó nữa. 


//// Tìm kiếm khóa trong Object: Kiểm tra có tồn tại khóa đó hay không? 
console.log("age" in Hieu); // true -> nếu có tồn tại; false -> nếu không tồn tại khóa. 