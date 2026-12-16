const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const history = document.getElementById("hist")
const dataList = [];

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
   answer.innerText = category;
   document.getElementById("answer").innerText = `bmi${total}, (${category})`;
   answer.innerText = `${total.toFixed(1)}, (${category})`;
   savehistory(total.toFixed(1), category);
});

function savehistory(totalValue, category){
      dataList.push({
         total: totalValue,
         category: category
      });
      history.innerText = "";

      dataList.forEach(function (item, index){
         const li = document.createElement("li");
         li.innerText = `${index + 1}: BMI ${item.total} - ${item.category}`;
         history.appendChild(li);
      });

}