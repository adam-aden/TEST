const weightInput = document.getElemantById("weight");
const heightInput = document.getElemantById("height");
const answer = document.getElementById("answer");

document.getElementById("calculate_btn").addEventListener("click", function(){
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);
    const answer = document.getElementById("answer");

    heighttotal = height / 100;
    bmi = heighttotal / (weight * weight);
    let category = "";
    if (bmi < 18.5) {
        category = "ผอมแห้ง";
    } else if (bmi < 23) {
        category = "ปกติ";
    } else if (bmi < 25) {
        category = "อ้วน";
    } else {
        category = "อ้วนมาก"; 
    }

    answer.innerText = category;

});