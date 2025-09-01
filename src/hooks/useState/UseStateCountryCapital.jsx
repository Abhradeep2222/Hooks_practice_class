//5  country capital name in as a data

import { useState } from "react";

export default function UseStateCountryCapital() { //component class name first alphabate is Capital ---- UseStateCountryCapital not useStateCountryCapital
  const [country, setCountry] = useState("India"); // innitial value using useState---->India [country is  (state) retrun a variable , setCountry is (setState) function name, setCountry is used to update the value of country ]
  const [capital, setCapital] = useState("New Delhi"); // initial value using useState---->New Delhi
  console.log(country, "country");
  console.log(capital, "capital");

  // Country and capital data (array of objects)
  const countries = [
    { name: "India", capital: "New Delhi" },
    { name: "USA", capital: "Washington, D.C." },
    { name: "Japan", capital: "Tokyo" },
    { name: "Germany", capital: "Berlin" },
    { name: "Australia", capital: "Canberra" },
  ];

  // Handle country change
  // This function is called when the user selects a different country
  const handleCountryChange = (event) => {
    const selectedCountry = event.target.value; // Get the selected country from the event (target is similar as a getElementById)
    setCountry(selectedCountry);
    const capital = countries.find((c) => c.name === selectedCountry)?.capital; // Find the capital of the selected country //
    setCapital(capital);
  };

  // Render component (html & css part)
  return (
    // start of fragment
    <>
      <div>
        <h2>Country: {country}</h2>
        <h2>Capital: {capital}</h2>  
        <select value={country} onChange={handleCountryChange}>
          {countries.map((country) => (
            <option key={country.name} value={country.name}>{country.name}</option>
          ))}
        </select>
      </div>
    </> // end of fragment
  );
}
