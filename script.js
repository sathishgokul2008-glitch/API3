function WeatherApp(){

this.cityInput = document.getElementById("city-input")
this.searchBtn = document.getElementById("search-btn")
this.weatherDisplay = document.getElementById("weather-display")
this.forecastContainer = document.getElementById("forecast")

this.apiKey = "a0ddbbc62d74269ae529600cd678ce1a"

}


WeatherApp.prototype.init = function(){

this.searchBtn.addEventListener("click", this.handleSearch.bind(this))

this.cityInput.addEventListener("keypress",(e)=>{
if(e.key==="Enter"){
this.handleSearch()
}
})

this.showWelcome()

}


WeatherApp.prototype.showWelcome = function(){

this.weatherDisplay.innerHTML =
"<p>Search for a city to see weather data 🌤</p>"

}


WeatherApp.prototype.handleSearch = function(){

const city = this.cityInput.value.trim()

if(city===""){
this.showError("Please enter city name")
return
}

this.getWeather(city)

this.cityInput.value=""

}


WeatherApp.prototype.getWeather = async function(city){

this.showLoading()

const weatherURL =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`

const forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`

try{

const [weatherRes, forecastRes] =
await Promise.all([
axios.get(weatherURL),
axios.get(forecastURL)
])

this.displayWeather(weatherRes.data)

const forecastData =
this.processForecastData(forecastRes.data.list)

this.displayForecast(forecastData)

}

catch(error){

this.showError("City not found ❌")

}

}


WeatherApp.prototype.displayWeather = function(data){

this.weatherDisplay.innerHTML =

`<div class="weather-card">

<h2>${data.name}</h2>

<p>🌡 Temp: ${data.main.temp} °C</p>

<p>🌤 ${data.weather[0].description}</p>

<p>💨 Wind: ${data.wind.speed} m/s</p>

</div>`

}


WeatherApp.prototype.processForecastData = function(list){

const dailyForecast=[]

for(let item of list){

if(item.dt_txt.includes("12:00:00")){
dailyForecast.push(item)
}

}

return dailyForecast.slice(0,5)

}


WeatherApp.prototype.displayForecast = function(data){

this.forecastContainer.innerHTML =

`<h3>5 Day Forecast</h3>
<div class="forecast-container"></div>`

const container =
this.forecastContainer.querySelector(".forecast-container")

data.forEach(day=>{

const date = new Date(day.dt_txt)

const card =

`<div class="forecast-card">

<p>${date.toLocaleDateString("en-US",{weekday:"short"})}</p>

<p>${day.main.temp}°C</p>

<p>${day.weather[0].main}</p>

</div>`

container.innerHTML += card

})

}


WeatherApp.prototype.showLoading = function(){

this.weatherDisplay.innerHTML =
`<div class="spinner"></div>`

this.forecastContainer.innerHTML = ""

}


WeatherApp.prototype.showError = function(message){

this.weatherDisplay.innerHTML =
`<p class="error">${message}</p>`

this.forecastContainer.innerHTML = ""

}


const app = new WeatherApp()

app.init()