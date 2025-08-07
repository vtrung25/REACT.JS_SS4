"use strict";
function printStudentInfo(student) {
    console.log(`Ten toi la ${student.name}, toi ${student.age} tuoi, email cua toi la ${student.email}.`);
}
let sinhVien = {
    name: "Trung",
    age: 20,
    email: "viettrung250906@gmail.com"
};
printStudentInfo(sinhVien);
