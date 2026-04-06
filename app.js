let foods = JSON.parse(localStorage.getItem("foods")||"[]");
let weights = JSON.parse(localStorage.getItem("weights")||"[]");
let goal = JSON.parse(localStorage.getItem("goal")||'{"kcal":2200,"weight":72}');

function save(){
  localStorage.setItem("foods",JSON.stringify(foods));
  localStorage.setItem("weights",JSON.stringify(weights));
  localStorage.setItem("goal",JSON.stringify(goal));
}

function switchTab(tab){
  document.getElementById("food").style.display = tab==="food"?"block":"none";
  document.getElementById("weight").style.display = tab==="weight"?"block":"none";
}

function addFood(type, g){
  let kcalMap = {rice:1.68, chicken:1.65, potato:0.76, protein:120};
  let kcal = type==="protein"?120*g:kcalMap[type]*g;

  foods.push({type, kcal, date:new Date().toDateString()});
  save();
  render();
}

function addWeight(val){
  weights.push({w:val, date:new Date().toLocaleDateString()});
  save();
  render();
}

function render(){
  let today = new Date().toDateString();
  let total = foods.filter(f=>f.date===today).reduce((a,b)=>a+b.kcal,0);
  let gap = total - goal.kcal;

  document.getElementById("food").innerHTML = `
    <h2>食事</h2>
    <button onclick="addFood('rice',100)">米</button>
    <button onclick="addFood('chicken',100)">鶏むね</button>
    <button onclick="addFood('potato',100)">じゃがいも</button>
    <button onclick="addFood('protein',1)">プロテイン</button>
    <p>合計 ${Math.round(total)} kcal</p>
    <p style="color:${gap>0?"red":"lightgreen"}">
      ${gap>0?"オーバー":"残り"} ${Math.abs(Math.round(gap))} kcal
    </p>
  `;

  let latest = weights.at(-1)?.w || 0;

  document.getElementById("weight").innerHTML = `
    <h2>体重</h2>
    <input placeholder="kg" onkeydown="if(event.key==='Enter'){addWeight(this.value);this.value='';}">
    <p>${latest} kg</p>
    <p>目標まであと ${Math.round(goal.weight - latest)} kg</p>
  `;
}

render();
