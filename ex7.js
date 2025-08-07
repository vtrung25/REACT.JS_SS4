"use strict";
function isPrime(n) {
    if (n < 2)
        return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0)
            return false;
    }
    return true;
}
function processInput(input) {
    if (typeof input === "string") {
        if (/^\d+$/.test(input)) {
            // Chuỗi toàn số
            const num = Number(input);
            return (num * num).toString();
        }
        else {
            const letterCount = (input.match(/[a-zA-Z]/g) || []).length;
            return `${letterCount} ký tự chữ cái`;
        }
    }
    else if (typeof input === "number") {
        if (isPrime(input)) {
            return "Là số nguyên tố";
        }
        else {
            return "Không phải số nguyên tố";
        }
    }
    if (input === true) {
        return "Giá trị là true - tiến hành xử lý";
    }
    else {
        return "Giá trị là false - dừng xử lý";
    }
    return "Unknown type";
}
// Test
console.log(processInput("123")); // 15129
console.log(processInput("abc123!")); // 3 ký tự chữ cái
console.log(processInput(7)); // Là số nguyên tố
console.log(processInput(10)); // Không phải số nguyên tố
console.log(processInput(true)); // Giá trị là true - tiến hành xử lý
console.log(processInput(false)); // Giá trị là false - dừng xử lý
