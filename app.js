
    var button={
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly"),
};
var prices=document.querySelectorAll(".price");
var units=document.querySelectorAll(".unit");
function setPeriod(period){
    prices.forEach(function(p){
        p.textContent=p.dataset[period];
    });
    units.forEach(function(u){
        u.textContent=period==="monthly"?"per month":"per year";
    });
    button.monthly.classList.remove("active");
    button.yearly.classList.remove("active");
    button[period].classList.add("active");
    Object.keys(button).forEach(function(key){
        button[key].setAttribute(
          "aria-pressed",
          String(key===period)
        );
    });
}

button.monthly.addEventListener("click",function(){
    setPeriod("monthly");
});
button.yearly.addEventListener("click",function(){
    setPeriod("yearly");
});
setPeriod("monthly");