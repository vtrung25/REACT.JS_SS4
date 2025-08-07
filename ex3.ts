type Student = {
    name: string;
    age: number;
    email: string;
};
function printStudentInfo(student: Student): void {
    console.log(`Ten toi la ${student.name}, toi ${student.age} tuoi, email cua toi la ${student.email}.`);
}
let sinhVien: Student = {
    name: "Trung",
    age: 20,
    email: "viettrung250906@gmail.com"
};
printStudentInfo(sinhVien);