const singleCountryWrapper = document.querySelector(".single-country-wrapper");
const modeWrapper = document.querySelector(".mode-wrapper");
const modeText = document.querySelector(".mode-text");

const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const countryName = urlParams.get("name");

async function getSingleCountry() {
  try {
    const response = await fetch(
      `https://api.restcountries.com/countries/v5/names.common/${countryName}`,
      {
        headers: { Authorization: "rc_live_6614e906a39a4c0d860268269e368b56" },
      },
    );

    if (!response.ok) {
      console.log("API Error:", response.status);
      console.log(result.errors);
      return;
    }

    const result = await response.json();

    const singleCountry = result.data.objects[0];

    let nativeName;

    if (singleCountry?.names?.native?.[0]) {
      nativeName = Object.values(singleCountry?.names?.native)?.[0].common;
    } else {
      nativeName = "No data";
    }

    const singleCountryData = `
        <div class="country-img-wrapper">
          <img
            src="${singleCountry?.flag?.url_svg || "./placeholder-img.png"}"
            alt="${singleCountry?.names?.common ?? ""} flag"
            class="single-country-img"
          />
        </div>  
        <div class="single-country-details-wrapper">
          <h2 class="single-country-name">${singleCountry?.names?.common ?? "No data"}</h2>

          <div class="country-details-left-right">
            <div class="country-details-left">
              <p class="">
                Native Name: <span class="native-name">${nativeName}</span>
              </p>

              <p>
                Population: <span class="country-population">${singleCountry?.population?.toLocaleString("en-IN") ?? "No data"}</span>
              </p>

              <p>Region: <span class="country-region">${singleCountry?.region ?? "No data"}</span></p>

              <p>
                Sub Region:
                <span class="country-sub-region">${singleCountry?.subregion ?? "No data"}</span>
              </p>

              <p>Capital: <span class="country-capital">${singleCountry?.capitals[0]?.name ?? "No data"}</span></p>
            </div>
            <div class="country-details-right">
              <p>Top Level Domain: <span class="top-level-domain">${singleCountry?.tlds?.join(", ") ?? "No data"}</span></p>

              <p>Currecies: <span class="currencies">${singleCountry?.currencies?.map((currency) => currency.name).join(", ") ?? "No data"}</span></p>

              <p>
                Languages: <span class="languages">${singleCountry?.languages.map((language) => language.name).join(", ") ?? "No data"}</span>
              </p>
            </div>
          </div>
          <div class="border-countries-wrapper">
            <h3 class="border-countries">Border Countries:</h3>
          </div>
        </div>`;

    singleCountryWrapper.innerHTML = singleCountryData;

    const borderCountryWrapper = document.querySelector(
      ".border-countries-wrapper",
    );

    if (singleCountry.borders) {
      singleCountry.borders.forEach((border) => {
        fetch(
          `https://api.restcountries.com//countries/v5/codes.alpha_3/${border}`,
          {
            headers: {
              Authorization: "rc_live_049104242991468c97395030eaccc2b9",
            },
          },
        )
          .then((response) => response.json())
          .then((countryData) => {
            // console.log(countryData.data.objects[0].names.common);

            const borderCountry = document.createElement("a");

            borderCountry.textContent =
              countryData.data.objects[0].names.common;

            borderCountry.href = `./country.html?name=${countryData.data.objects[0].names.common}`;

            borderCountryWrapper.appendChild(borderCountry);
          })

          .catch((err) => {
            console.log(err);
          });
      });
    }
  } catch (error) {
    console.log(error);
  }
}

getSingleCountry();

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
