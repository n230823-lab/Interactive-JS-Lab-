
console.log("Hello this is console log");
var name1="kalyani";
let x=5;
let y=10;
let sum;
sum=x+y;
console.log(sum);
console.log(name1);
function showVariables() {
    let x = 10;
    let y = 20;
    let sum = x + y;

    document.getElementById("result").innerHTML =
        "Sum = " + sum;
}// Example 1: Global Scope
let globalName = "JavaScript";

function scope1() {
    document.getElementById("output1").innerText =
        "Output: " + globalName;
}


// Example 2: Function Scope
function scope2() {
    function display() {
        var age = 20;
        return age;
    }

    document.getElementById("output2").innerText =
        "Output: " + display();
}


// Example 3: Local Scope
function scope3() {
    function student() {
        let marks = 90;
        return marks;
    }

    document.getElementById("output3").innerText =
        "Output: " + student();
}


// Example 4: Block Scope
function scope4() {
    {
        let x = 10;
        document.getElementById("output4").innerText =
            "Output: " + x;
    }
}