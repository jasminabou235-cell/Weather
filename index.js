let weather = {
    apiKey: "129497bcec19769dd1992a1140462133",
    fetchWeather: function (cityName) {
        fetch("https://api.openweathermap.org/data/2.5/weather?q=" +
            cityName +
            "&units=metric&appid=" +
            this.apiKey)
            .then(response => response.json())
            .then(data => {
                console.log(data);
                this.displayData(data);

            })
    },
    displayData: function (data) {
        document.querySelector(".weather").classList.remove("loading")
        document.querySelector(".city").innerText = "Weather in " + data.name
        document.querySelector(".temp").innerText = data.main.temp + "°C"
        document.querySelector(".humidity").innerText = "humidity: " + data.main.humidity + "%"
        document.querySelector(".wind").innerText = "Wind speed: " + data.wind.speed + "km/h"
        document.querySelector(".description").innerText = data.weather[0].description
        document.querySelector(".icon").src = "https://openweathermap.org/img/wn/" + data.weather[0].icon + ".png";
    }
}
weather.fetchWeather("Beirut")
const searchBtn = document.getElementById("searchButton")
const searchBar = document.querySelector(".search-bar")
searchBar.addEventListener("keyup", (event) => {
    console.log(event)
    if (event.key == "Enter") {
        const city = searchBar.value
        weather.fetchWeather(city)
    }
})
searchBtn.addEventListener("click", () => {
    const city = searchBar.value
    weather.fetchWeather(city)

})