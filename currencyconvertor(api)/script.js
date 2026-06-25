var inpsel = document.getElementById("inselect");
var outsel = document.getElementById("outselect");
var innum = document.getElementById("innum");
var outnum = document.getElementById("outnum");
var eqv = document.getElementById("equal");

exchange();

//change function
function exchange() {
  fetch(
    `https://v6.exchangerate-api.com/v6/349cf257cb1cf32f0863cc26/latest/${inpsel.value}`
  )
    .then((res) => res.json())
    .then((data) => {
      const rate = data.conversion_rates[outsel.value];
      outnum.value = (innum.value * rate).toFixed(2);
      eqv.innerText= `1 ${inpsel.value} = ${rate}  ${outsel.value}`
    });
}

inpsel.addEventListener("change", exchange);
innum.addEventListener("input", exchange);
outsel.addEventListener("change", exchange);
