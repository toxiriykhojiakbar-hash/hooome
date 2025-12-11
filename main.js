const num1 = +prompt("1-raqamni kiriting")
alert("iltimos operator tanlang")
const operator = +prompt("1) + \n 2)- \n 3)* \n 4) /")
const num2= +prompt("2-raqamni kiriting")

if (operator === 1){
    let = num1 + num2;
    alert(`javob: ${num1 + num2}`)
} else if (operator === 2) {
    let = num1 - num2;
    alert(`javob: ${num1 - num2}`)
} else if (operator === 3) {
    let = num1 * num2;
    alert(`javob: ${num1 * num2}`)
} else if (operator === 4) 
    if (num2 === 0) {
        alert("0 ga bo‘lish mumkin emas!");
    } else {
        const result = Math.round(num1 / num2);
        alert(`Javob: ${result}`);
    }   