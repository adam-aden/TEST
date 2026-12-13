const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");

document.getElementById("calculate-btn").addEventListener("click", function(){
   const weight = parseFloat(weightInput.value);
   const height = parseFloat(heightInput.value);

   const heighttotal = height / 100;
   const total = weight / (heighttotal * heighttotal)
   let category = "";
   if (total < 18.5) {
      category = 'skinny'
   }
   answer.innerText = category

});
