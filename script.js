const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

searchBtn.addEventListener("click", getCountry);

async function getCountry() {
  const countryCode = countryInput.value.trim().toUpperCase();

  if (!countryCode) {
    result.innerHTML = "Please enter a country code!";
    return;
  }

  result.innerHTML = "Loading...";

  try {
    const response = await fetch(`https://countries.dev/alpha/${countryCode}`);

    if (!response.ok) {
      throw new Error("Country not found!");
    }

    const data = await response.json();

    result.innerHTML = `
            <h2>${data.name}</h2>
            <img src="${data.flag}" alt="Country flag">
            <p><strong>Capital:</strong> ${data.capital}</p>
            <p><strong>Region:</strong> ${data.region}</p>
            <p><strong>Population:</strong> ${data.population}</p>
        `;
  } catch (error) {
    result.innerHTML = error.message;
  }
}
