let input:  string | number;
function checkInputType(input: string | number): void {
    if (typeof input === 'string') {
        console.log(`${input.length} ki tự`);
    } else {
        if (input % 2 === 0) {
            console.log("Số chẵn");
        } else {
            console.log("Số lẻ");
        }
    }
}
checkInputType("Hello123");
checkInputType(42);
checkInputType(7);