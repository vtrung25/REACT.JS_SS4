"use strict";
function printIntersectionInfo(info) {
    console.log(`Name: ${info.name}, Age: ${info.age}, Employee ID: ${info.employeeId}, Department: ${info.department}`);
}
let employeeInfo = {
    name: "Viet Trung",
    age: 25,
    employeeId: 12345,
    department: "Engineering"
};
printIntersectionInfo(employeeInfo);
