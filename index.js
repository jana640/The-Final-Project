
let zodiac = {
    apiKey: "zXD6AwcMImchc3bJ4pkdNCn9NxDVeNhXGud3bQg0"
   , zodiacHoroscope: function (zodiacName) {
        fetch("https://api.api-ninjas.com/v1/horoscope?zodiac=" + zodiacName )
            .then(response => response.json())
            .then(data => {
                console.log(data);
                this.displayData(data);
            })


    },
    displayData: function(data){
        document.querySelector(".result").innerText=data.horoscope
    }
}
const searchBtn = document.getElementById("searchButton")
const searchBar = document.getElementById("search-bar")
searchBar.addEventListener("keyup", (event) => {
    console.log(event)
    if (event.key == "Enter") {
        const name = searchBar.value
        zodiac.zodiacHoroscope(name)

    }
})
searchBtn.addEventListener("click", () => {
    const name = searchBar.value
   zodiac.zodiacHoroscope(name)


})
