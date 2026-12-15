const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");

document.getElementById("calculate-btn").addEventListener("click", function(){
   const weight = parseFloat(weightInput.value);
   const height = parseFloat(heightInput.value);
   const answer = document.getElementById("answer");

   const heighttotal = height / 100;
   const total = weight / (heighttotal * heighttotal);
   let category = "";
   if (total < 18.5) {
      category = "skinny";
   } else if (total < 23) {
      category = "normal";
   } else if (total < 25) {
      category = "fat";
   } else {
      category = "very fat";
   }
   answer.innerText = category

});

function history(){
   const data = []

   const hiss = document.getElementById(hiss)
   if (category) {
      data.push(category)
      hiss.innerText = data
   }
   
}