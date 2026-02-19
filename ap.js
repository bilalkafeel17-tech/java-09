  // Exercise 1: Change Heading Text
    function changetext() {
 document.querySelector("#text").innerHTML = "Welcome to JavaScript";
 }
console.log("Exercise 1: Change Heading Text - Completed");
// Exercise 2: Change Paragraph Text
    function updateText() {
 document.querySelector("#para").innerHTML = "Welcome to JavaScript";
 }
console.log("Exercise 2: Change Paragraph Text - Completed");
// Exercise 3: Show Input Value
function showName() {
    var inputValue = document.querySelector("#name").value;
    document.querySelector("#result").innerHTML = inputValue;
}
console.log("Exercise 3: Show Input Value - Completed");
// Exercise 4: Change Text After Delay
 function delayedText() {
 setTimeout(function () {
document.querySelector("#msg").innerHTML =
"Text changed after 3 seconds!";
 }, 3000);
}
        console.log("Exercise 4: Change Text After Delay - Completed");
        //Exercise 5: Simple Text Change
function changeMessage() {
    document.querySelector("#message").innerHTML = "Text has been changed!";
    
}
console.log("Exercise 5: Simple Text Change - Completed");