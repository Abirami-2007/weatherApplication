
const cityInput = document.getElementById("city");
const btn = document.getElementById("sbtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
/* You can only use await inside an async function.
await are used when a task takes time to complete.
Without them, JavaScript would continue running the next lines before the data arrives.
await can be used only inside async function */
async function result(){
    const city = cityInput.value.trim();
      if(city === ""){
        alert("Please enter a city name");
        return;
    }
    const APIKEY = 'key';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    if(data.cod === "404"){
    alert("City not found");
    return;
    }
    console.log(data);
    cityName.innerHTML = data.name;
    temperature.innerHTML = data.main.temp + "°C";
    condition.innerHTML = data.weather[0].main;
}
// btn.addEventListener("click",result()) if we do this then the result is shown immediately when page loaded
btn.addEventListener("click",result)
//Browser, here is the function. When a click happens on this button, you call it.