const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const data = [];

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
   const hist = function history(category){
      return hist
   }

});

function history(category){
      data.push({
         total 
         category
      });
      hist.innerText = "";

      data.forEach(function (item, index){
         const li = document.createElement("li");
         li.innerText = '${index + 1}: '
      });

}