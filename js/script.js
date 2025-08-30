let firstUi = document.querySelector(".firstUi");
let secondUi = document.querySelector(".secondUi");
let thirdUi = document.querySelector(".thirdUi");
let fourthUi = document.querySelector(".fourthUi");
let firstInput = document.querySelector(".firstInput");
let secondInput = document.querySelector(".secondInput");
let thirdInput = document.querySelector(".thirdInput");
let fourthInput = document.querySelector(".fourthInput");
let firstInputBtn = document.querySelector(".firstInputBtn");
let secondInputBtn = document.querySelector(".secondInputBtn");
let thirdInputBtn = document.querySelector(".thirdInputBtn");
let fourthInputBtn = document.querySelector(".fourthInputBtn");
let firstUiError = document.querySelector(".firstUiError");
let secondUiError = document.querySelector(".secondUiError");
let thirdUiError = document.querySelector(".thirdUiError");
let fourthUiError = document.querySelector(".fourthUiError");
let secondUiHeading = document.querySelector(".secondUiHeading");
let thirdUiHeading = document.querySelector(".thirdUiHeading")
let fourthUiHeading = document.querySelector(".fourthUiHeading");


function errorHandler(element) {
    setTimeout(() => {
        element.innerHTML = "";
    }, 3000);
}

firstInputBtn.addEventListener("click",() => {
    let value = Number(firstInput.value)
    if(value){
        firstUiError.innerHTML = "Please Enter Your Name";
        errorHandler(firstUiError);
    }else if(value == ""){
        firstUiError.innerHTML = "Please Fill Your Name";
        errorHandler(firstUiError);
    }else{
        firstUi.style.display = "none";
        secondUi.style.display = "block";
        secondUiHeading.innerHTML = "Welcome " + firstInput.value + " (Player One)";
    }
})

secondInputBtn.addEventListener("click",() => {
    let value = Number(secondInput.value)
    if(!value){
        secondUiError.innerHTML = "Please Input a Number";
        errorHandler(secondUiError);
    }else if(value == ""){
        secondUiError.innerHTML = "Please Fill The Input";
        errorHandler(secondUiError);
    }else if(value > 10 || value <= 0){
        secondUiError.innerHTML = "Please Enter A Number Between 1 to 10";
        errorHandler(secondUiError);
    }else{
        secondUi.style.display = "none";
        thirdUi.style.display = "block";
        thirdUiHeading.innerHTML = "Player Two";
    }
})

thirdInputBtn.addEventListener("click",() => {
    let value = Number(thirdInput.value)
    if(value){
        thirdUiError.innerHTML = "Please Enter Your Name";
        errorHandler(thirdUiError);
    }else if(value == ""){
        thirdUiError.innerHTML = "Please Fill Your Name";
        errorHandler(thirdUiError);
    }else{
        thirdUi.style.display = "none";
        fourthUi.style.display = "block";
        fourthUiHeading.innerHTML = "Welcome " + thirdInput.value + " (Player Two)";
    }
})

let count = 5;

fourthInputBtn.addEventListener("click",() => {
    let value = Number(fourthInput.value)
    if(!value){
        fourthUiError.innerHTML = "Please Input a Number";
        errorHandler(fourthUiError);
    }else if(value == ""){
        fourthUiError.innerHTML = "Please Fill The Input";
        errorHandler(fourthUiError);
    }else if(value > 10 || value <= 0){
        fourthUiError.innerHTML = "Please Enter A Number Between 1 to 10";
        errorHandler(fourthUiError);
    }else{
        if(value == secondInput.value){
            fourthUiHeading.innerHTML = "Congratulations " + thirdInput.value + " Wins";
            fourthInput.style.display = "none";
            fourthInputBtn.style.display = "none";
            fourthUiError.innerHTML = "Game Over";
        }else{
            count--;
            fourthUiError.innerHTML = "You Have " + count + " Chances Left";
            if(count == 0){
            fourthUiError.innerHTML = "Game Over";
            fourthInput.style.display = "none";
            fourthInputBtn.style.display = "none";
            fourthUiHeading.innerHTML = "You have no chances left; " + firstInput.value + " Wins";
            }
        }
    }
})