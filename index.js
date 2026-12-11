var input1 = document.getElementById("num1");
var input2 = document.getElementById("num2");
var  button = document.getElementById("btn");
var result = document.getElementById("result");

var add = function (val1, val2) {
    return val1 + val2;
};
button.addEventListener("click", function () {
    var firstVal = input1.value;
    var secondVal = input2.value;
    result.textContent = add(+firstVal, +secondVal);
});
