const countryWrapper = document.querySelector(".country-details-wrapper");
const selectedRegion = document.querySelector("#selectCountry");
const searchInput = document.querySelector("#searchInput");
const modeWrapper = document.querySelector(".mode-wrapper");
const modeText = document.querySelector(".mode-text");

let allCountries;

async function fetchCountry() {
  try {
    const response = await fetch(
      // "https://api.restcountries.com/countries/v5?limit=100",
      {
        headers: {
          Authorization: "rc_live_6614e906a39a4c0d860268269e368b56",
        },
      },
    );

    if (!response.ok) {
      console.log("API Error:", response.status);
      return;
    }

    const result = await response.json();

    const countriesData = result.data.objects;

    //Render All Countries
    renderCountries(countriesData);

    //Search Filter
    allCountries = countriesData;
  } catch (err) {
    console.error("Fetch Error:", err);
  }
}

fetchCountry();

//User Selected Mode
// const currentTheme = localStorage.getItem("theme");

// if (currentTheme === "night") {
//   document.body.classList.add("dark-mode");
//   document.querySelector(".dark").style.display = "none";
//   document.querySelector(".light").style.display = "inline-flex";
//   modeText.textContent = "Light Mode";
// } else {
//   document.querySelector(".light").style.display = "none";
//   document.querySelector(".dark").style.display = "inline-flex";
//   modeText.textContent = "Dark Mode";
// }

// //Change Mode

// modeWrapper.addEventListener("click", () => {
//   document.body.classList.toggle("dark-mode");

//   if (document.body.classList.contains("dark-mode")) {
//     document.querySelector(".dark").style.display = "none";
//     document.querySelector(".light").style.display = "inline-flex";
//     modeText.textContent = "Light Mode";
//     localStorage.setItem("theme", "night");
//   } else {
//     document.querySelector(".light").style.display = "none";
//     document.querySelector(".dark").style.display = "inline-flex";
//     modeText.textContent = "Dark Mode";
//     localStorage.setItem("theme", "day");
//   }
// });

//--------- OR Using a Function-------------

// Get saved theme
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "night") {
  document.body.classList.add("dark-mode");
}

updateTheme(currentTheme === "night");

// Change theme
modeWrapper.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  updateTheme(isDark);

  localStorage.setItem("theme", isDark ? "night" : "day");
});

function updateTheme(isDark) {
  if (isDark) {
    document.querySelector(".dark").style.display = "none";
    document.querySelector(".light").style.display = "inline-flex";
    modeText.textContent = "Light Mode";
  } else {
    document.querySelector(".light").style.display = "none";
    document.querySelector(".dark").style.display = "inline-flex";
    modeText.textContent = "Dark Mode";
  }
}

//Search Filter
searchInput.addEventListener("input", (evt) => {
  const countryString = evt.target.value.toLowerCase();

  const cleanText = countryString.trim();

  const filteredCountry = allCountries.filter((country) => {
    return country.names.common.toLowerCase().includes(cleanText);
  });

  renderCountries(filteredCountry);
});

//Select Filter
selectedRegion.addEventListener("change", (evt) => {
  const regionData = evt.target.value;

  async function filterCountries(region) {
    try {
      const response = await fetch(
        `https://api.restcountries.com/countries/v5/region/${region}`,
        {
          headers: {
            Authorization: "rc_live_6614e906a39a4c0d860268269e368b56",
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

      //Render Filtered Countries
      renderCountries(countriesData);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  }

  filterCountries(regionData);
});

function renderCountries(countriesData) {
  countryWrapper.innerHTML = "";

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
}
