"use strict";
let point = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
let average = point.reduce((sum, score) => sum + score, 0) / point.length;
console.log(`Average score: ${average.toFixed(2)}`);
