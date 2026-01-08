const BASE_URL = "https://open.er-api.com/v6/latest";

const countryList = {
  AED: "AE", AFN: "AF", XCD: "AG", ALL: "AL", AMD: "AM",
  ANG: "AN", AOA: "AO", ARS: "AR", AUD: "AU", AZN: "AZ",
  BDT: "BD", BHD: "BH", BMD: "BM", BRL: "BR", CAD: "CA",
  CHF: "CH", CNY: "CN", EUR: "FR", GBP: "GB", HKD: "HK",
  IDR: "ID", INR: "IN", JPY: "JP", KRW: "KR", KWD: "KW",
  LKR: "LK", MXN: "MX", MYR: "MY", NGN: "NG", NPR: "NP",
  NZD: "NZ", OMR: "OM", PKR: "PK", QAR: "QA", RUB: "RU",
  SAR: "SA", SGD: "SG", THB: "TH", TRY: "TR", USD: "US",
  ZAR: "ZA"
};

let dropdowns = document.querySelectorAll(".select-container select");
let btn = document.querySelector(".bttn");
let fromCurry = document.querySelector(".from select");
let toCurry = document.querySelector(".to select");
let text = document.querySelector(".text p");

for (let select of dropdowns) {
  for (let country in countryList) {
    let option = document.createElement("option");
    option.value = country;
    option.innerText = country;

    if (select.name === "from" && country === "USD") {
      option.selected = true;
    }
    if (select.name === "to" && country === "INR") {
      option.selected = true;
    }

    select.append(option);
  }


  select.addEventListener("change", (e) => {
    let selectBox = e.target.closest(".select-container");
    let img = selectBox.querySelector("img");
    let code = countryList[e.target.value];
    img.src = `https://flagsapi.com/${code}/flat/64.png`;
  });
}

btn.addEventListener("click", async (e) => {
  e.preventDefault();

  let amountInput = document.querySelector("form input");
  let amount = Number(amountInput.value);

  if (isNaN(amount) || amount < 1) {
    amount = 1;
    amountInput.value = 1;
  }

  try {
    let response = await fetch(`${BASE_URL}/USD`);
    let data = await response.json();
   console.log(data);
   
    let fromRate = data.rates[fromCurry.value];
    let toRate = data.rates[toCurry.value];

    let finalAmount = ((amount / fromRate) * toRate).toFixed(2);

    text.innerText = `${amount} ${fromCurry.value} = ${finalAmount} ${toCurry.value}`;
  } catch (error) {
    text.innerText = "Something went wrong. Try again!";
  }
});
