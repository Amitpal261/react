// Base_Url = "https://uselessfacts.jsph.pl/random.json?language=en";
// let promise = fetch(Base_Url);
// console.log(promise);


async function getFact() {
  try {
    const res = await fetch("https://catfact.ninja/fact");
    const data = await res.json();
    document.getElementById("fact").innerText = data.fact;
  } catch (error) {
    console.log("Error fetching fact", error);
  }
}
