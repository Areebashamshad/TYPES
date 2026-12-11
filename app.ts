export{};
const input1 = document.getElementById("num1") as HTMLInputElement;
const input2 = document.getElementById("num2") as HTMLInputElement;
const  button = document.getElementById("btn") as HTMLButtonElement;

var add = function (val1:number, val2:number) {
    return val1 + val2;
};
button.addEventListener("click", function () {
    const firstVal = input1.value;
    const secondVal = input2.value;
    console.log(add(+firstVal, +secondVal));
});