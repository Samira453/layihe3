const lInpt = document.getElementById("leftInput");
const rInpt = document.getElementById("rightInput");
const leftBtns = document.querySelectorAll(".left .curritem");
const rightBtns = document.querySelectorAll(".right .curritem");
let  curLeft = "RUB";
let  curRight = "USD";
let lastChangedSide = "left";

function toggleActive(btns, activeBtn) {
    for (var idx = 0; idx < btns.length; idx++) {
        btns[idx].classList.remove("curritem-active");
    }
    activeBtn.classList.add("curritem-active");
}

window.onload = function() {
    toggleActive(leftBtns, leftBtns[0]);
    toggleActive(rightBtns, rightBtns[1]);
    triggerConversion();
};

function restrictInput(inp) {
    inp.value = inp.value.replace(",", ".");
    if (inp.value.indexOf(".") !== -1) {
        var decpart1 = inp.value.split(".");
        if (decpart1[1].length > 5) decpart1[1] = decpart1[1].slice(0,5);
        inp.value = decpart1.join(".");
    }
}
function triggerConversion() {
    var amt = lastChangedSide === "left" ? Number(lInpt.value) : Number(rInpt.value);
    if (!amt) return;

    if (curLeft === curRight) {
        simpleCopy(amt);
        return;
    }
    var baseCur = lastChangedSide === "left" ? curLeft : curRight;
    fetchRates(baseCur, function(rate){
        applyRate(amt, rate);
    });
}
function simpleCopy(value){
    if (lastChangedSide === "left") rInpt.value = value;
    else lInpt.value = value;
}

function fetchRates(currency, callback){
    fetch("https://open.er-api.com/v6/latest/" + currency)
    .then(function(resp){ return resp.json(); })
    .then(function(data){
        var rate = lastChangedSide === "left" ? data.rates[curRight] : data.rates[curLeft];
        callback(rate);
    })
    .catch(function(err){ console.error("Fetch failed:", err); });
}
function applyRate(amount, rate){
    if (lastChangedSide === "left") rInpt.value = (amount * rate).toFixed(5);
    else lInpt.value = (amount * rate).toFixed(5);
}
for (var i = 0; i < leftBtns.length; i++) {
    leftBtns[i].addEventListener("click", function(){
        toggleActive(leftBtns, this);
        curLeft = this.textContent.trim();
        triggerConversion();
    });
}
for (var i = 0; i < rightBtns.length; i++) {
    rightBtns[i].addEventListener("click", function(){
        toggleActive(rightBtns, this);
        curRight = this.textContent.trim();
        triggerConversion();
    });
}
lInpt.addEventListener("input", function(){
    lastChangedSide = "left";
    restrictInput(lInpt);
    triggerConversion();
});
rInpt.addEventListener("input", function(){
    lastChangedSide = "right";
    restrictInput(rInpt);
    triggerConversion();
});




