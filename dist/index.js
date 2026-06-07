"use strict";
const doubleFactorial = (n) => {
    if (typeof n !== 'number' || isNaN(n) || !Number.isInteger(n) || n < 0) {
        throw new Error("Ошибка: Входное значение должно быть целым неотрицательным числом");
    }
    if (n === 0 || n === 1)
        return 1;
    return n * doubleFactorial(n - 2);
};
console.log("Задание 1");
console.log("Двойной факториал 6!! =", doubleFactorial(6));
console.log("Двойной факториал 7!! =", doubleFactorial(7));
console.log("Двойной факториал 0!! =", doubleFactorial(0));
try {
    doubleFactorial(-3);
}
catch (e) {
    console.log(e.message);
}
const filterNumbers = (...args) => {
    return args.filter((item) => typeof item === 'number' && !isNaN(item));
};
console.log("Задание 2");
console.log("Только числа:", filterNumbers("тест", 10, "привет", 25, 0, "мир", -5));
const calculate = (arg1, arg2, arg3) => {
    let n1, n2, op;
    if (Array.isArray(arg1)) {
        [n1, op, n2] = arg1;
    }
    else {
        n1 = arg1;
        op = arg3;
        n2 = arg2;
    }
    switch (op) {
        case '+': return n1 + n2;
        case '-': return n1 - n2;
        case '*': return n1 * n2;
        case '/':
            if (n2 === 0)
                throw new Error("Деление на ноль!");
            return n1 / n2;
        default:
            throw new Error("Неверный оператор");
    }
};
console.log("Задание 3");
console.log("Обычный вызов (10 * 5) =", calculate(10, 5, '*'));
console.log("Вызов через массив [20, '/', 4] =", calculate([20, '/', 4]));
const applyOperation = (arr, operation) => {
    return arr.map(operation);
};
console.log("Задание 5(по факту 4)");
const numbersArray = [1, 2, 3, 4, 5];
const double = (x) => x * 2;
console.log("Умножение на 2:", applyOperation(numbersArray, double));
const square = (x) => Math.pow(x, 2);
console.log("Возведение в квадрат:", applyOperation(numbersArray, square));
