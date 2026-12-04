const countryWrapper = document.querySelector(".country-details-wrapper");

const selectedRegion = document.querySelector("#selectCountry");

async function fetchCountry() {
  try {
    const response = await fetch(
      "https://api.restcountries.com/countries/v5?limit=100",
      {
        headers: {
          Authorization: "rc_live_049104242991468c97395030eaccc2b9",
        },
      },
    );

    if (!response.ok) {
      console.log("API Error:", response.status);
      console.log(result.errors);
      return;
    }

    const result = await response.json();

    const countriesData = result.data.objects;

    countriesData.forEach((country) => {
      const countryCard = document.createElement("a");
      countryCard.href = `./country.html?name=${country?.names?.common}`;
      countryCard.classList.add("country-card");

      countryCard.innerHTML = `
        <div class="img-container">
            <img src="${country?.flag?.url_svg || "./placeholder-img.png"}" alt="${country?.names?.common ?? ""} flag" class="flagImg" />
        </div>
        <div class="country-details">
            <h2 id="countryName">${country?.names?.common ?? "No data"}</h2>
            <p class="details-para">
              Population: <span id="population">${country?.population?.toLocaleString("en-IN") ?? "No data"}</span>
            </p>
            <p class="details-para">
              Region: <span id="region">${country?.region ?? "No data"}</span>
            </p>
            <p class="details-para">
              Capital: <span id="capital">${country?.capitals[0]?.name ?? "No data"}</span>
            </p>
        </div>`;

      countryWrapper.appendChild(countryCard);
    });
  } catch (err) {
    console.error("Fetch Error:", err);
  }
}

fetchCountry();

selectedRegion.addEventListener("change", (evt) => {
  const region = evt.target.value;

  fetch(`https://api.restcountries.com/countries/v5/region/${region}`, {
    headers: {
      Authorization: "rc_live_049104242991468c97395030eaccc2b9",
    },
  })
    .then((response) => response.json())
    .then((regionData) => {
      console.log(regionData.data.objects);
    })
    .catch((err) => console.log(err));
});
