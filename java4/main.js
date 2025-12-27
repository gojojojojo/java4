    

    let n = Number (prompt("შეიყვანეთ რიცხვი:"));

 let sum = 0;

for (let i = 1; i <= n; i++) {
    sum += i;
}

console.log("1-დან " + n + "-მდე რიცხვების ჯამი არის: " + sum);




let username = prompt("შეიყვანეთ username:");

while (username.length < 5 || username.length > 15 || username.includes(" ")) {
    username = prompt("შეიყვანეთ username:");
}

console.log("თქვენი username არის: " + username);




let num1 = parseInt(prompt("შეიყვანეთ პირველი რიცხვი:"));
let num2 = parseInt(prompt("შეიყვანეთ მეორე რიცხვი:"));

let gcd = 1;

for (let i = 1; i <= num1 && i <= num2; i++) {
    if (num1 % i === 0 && num2 % i === 0) {
        gcd = i;
    }
}

console.log("უ.ს.გ არის: " + gcd);





let num = parseInt(prompt("შეიყვანეთ რიცხვი:"));

let sumSquares = 0;
let sumOddSquares = 0;
let productEven = 1;

for (let i = 0; i <= num; i++) {
    sumSquares += i * i;
    
    if (i % 2 === 1) {
        sumOddSquares += i * i;
    }
    
    if (i % 2 === 0 && i !== 0) {
        productEven *= i;
    }
}

let result = sumOddSquares - productEven;

console.log("რიცხვების კვადრატების ჯამი: " + sumSquares);
console.log("კენტი რიცხვების კვადრატების ჯამი: " + sumOddSquares);
console.log("ლუწი რიცხვების ნამრავლი: " + productEven);
console.log("კენტი კვადრატების ჯამი - ლუწი ნამრავლი: " + result);





let countOdd = 0;
let sumEven = 0;

for (let i = 20; i >= 0; i--) {
    if (i % 2 === 1) {
        countOdd++;
    }
    
    if (i % 2 === 0) {
        sumEven += i;
    }
}

console.log("კენტების რაოდენობა: " + countOdd);
console.log("ლუწების ჯამი: " + sumEven);



let numb1 = parseInt(prompt("შეიყვანეთ პირველი რიცხვი:"));
let numb2 = parseInt(prompt("შეიყვანეთ მეორე რიცხვი:"));

let productEven1 = 1;
let countOdd1 = 0;

for (let i = numb1; i <= numb2; i++) {
    if (i % 2 === 0) {
        productEven1 *= i;
    }
    
    if (i % 2 === 1) {
        countOdd1++;
    }
}

console.log("ლუწი რიცხვების ნამრავლი: " + productEven);
console.log("კენტი რიცხვების რაოდენობა: " + countOdd);




let i = 1;
let count5 = 0;
let sum12Squares = 0;

while (i <= 40) {
    if (i % 5 === 0) {
        count5++;
    }
    
    if (i % 12 === 0) {
        sum12Squares += i * i;
    }
    
    i++;
}

console.log("5-ის ჯერადების რაოდენობა: " + count5);
console.log("12-ის ჯერადების კვადრატების ჯამი: " + sum12Squares);




let sumOdd1 = 0;
let sumEven1 = 0;

while (i <= 52) {
    if (i % 2 === 1) {
        sumOdd1 += i;
    }
    
    if (i % 2 === 0) {
        sumEven1 += i;
    }
    
    i++;
}

let difference = sumOdd1 - sumEven1;

console.log("კენტი რიცხვების ჯამი: " + sumOdd1);
console.log("ლუწი რიცხვების ჯამი: " + sumEven1);
console.log("სხვაობა: " + difference);