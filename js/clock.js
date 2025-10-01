// Kullanıcıdan isim al
let name = prompt( "Lütfen adınızı giriniz:");
document.getElementById("myName").innerHTML = name ? name : "Misafir";

// Saat fonksiyonu
function showTime() {
  let date = new Date();
  let day = date.toLocaleDateString("tr-TR", { weekday: "long" });
  let time = date.toLocaleTimeString("tr-TR");
  document.getElementById("myClock").innerHTML = `${day}, ${time}`;
}

// Her saniyede yenile
setInterval(showTime, 1000);
showTime();
