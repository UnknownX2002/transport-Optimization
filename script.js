//----------------------------------
// DARK MODE
//----------------------------------

const themeButton =
document.getElementById("themeToggle");

themeButton.addEventListener("click", () => {

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

themeButton.innerHTML =
"☀️ Light Mode";

}else{

themeButton.innerHTML =
"🌙 Dark Mode";
}

});

//----------------------------------
// COST CHART
//----------------------------------

const costCtx =
document
.getElementById("costChart");

new Chart(costCtx, {

type:"bar",

data:{

labels:[
"Initial Cost",
"Optimal Cost"
],

datasets:[{

label:"Transportation Cost",

data:[
1400,
1240
],

backgroundColor:[
"rgba(255,99,132,0.7)",
"rgba(54,162,235,0.7)"
],

borderWidth:2

}]

},

options:{

responsive:true,

plugins:{

title:{

display:true,

text:
"Cost Comparison: Least Cost vs MODI Method"

}

}

}

});

//----------------------------------
// KPI CHART
//----------------------------------

const kpiCtx =
document
.getElementById("kpiChart");

new Chart(kpiCtx, {

type:"doughnut",

data:{

labels:[
"Cost Reduction",
"Remaining Cost"
],

datasets:[{

data:[
11.4,
88.6
],

backgroundColor:[
"#28a745",
"#0d6efd"
]

}]

},

options:{

responsive:true,

plugins:{

title:{

display:true,

text:
"Transportation Cost Reduction"

}

}

}

});
