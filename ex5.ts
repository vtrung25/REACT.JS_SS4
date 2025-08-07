type Person = {
    name: string;
    age: number;
};
type Employee = {
    employeeId: number;
    department: string;
};
type Intersection = Person & Employee;
function printIntersectionInfo(info: Intersection): void {
    console.log(`Name: ${info.name}, Age: ${info.age}, Employee ID: ${info.employeeId}, Department: ${info.department}`);
}
let employeeInfo: Intersection = {
    name: "Viet Trung",
    age: 25,
    employeeId: 12345,
    department: "Engineering"
};
printIntersectionInfo(employeeInfo);