const API_KEY = "ca7db6f1eaa52f3926182704fe39494d"

const input = document.getElementById("input")
const buton = document.getElementById("buton")
const sonuc = document.getElementById("sonuc")

const havaDurumunuGetir = async () => {
    const sehir = input.value

    if (!sehir) {
        alert("Lütfen bir şehir adı gir")
        return
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${sehir}&appid=${API_KEY}&units=metric&lang=tr`
        )

        if (!response.ok) {
            throw new Error("Şehir bulunamadı!")
        }

        const data = await response.json()

        sonuc.style.display = "block"
        sonuc.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <div class="sicaklik">${Math.round(data.main.temp)}°C</div>
         <div class="durum">${data.weather[0].description}</div>
      <div class="detaylar">
        <span>💧 Nem: ${data.main.humidity}%</span>
        <span>💨 Rüzgar: ${data.wind.speed} m/s</span>
        <span>🌡 Hissedilen: ${Math.round(data.main.feels_like)}°C</span>
      </div>
    `
    } catch (hata) {
        sonuc.style.display = "block"
        sonuc.innerHTML = `<p>Hata: ${hata.message}</p>`

    }
}

buton.addEventListener("click", havaDurumunuGetir)

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") havaDurumunuGetir()
})