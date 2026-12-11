// 1. Console-logs: hover over een plaatje
var plaatjes = document.querySelectorAll("img");
for (var i = 0; i < plaatjes.length; i++) {
  plaatjes[i].addEventListener("mouseover", function () {
    console.log("Gebruiker hovert over plaatje: " + this.alt);
  });
}

// Log klikken op links in het menu
var links = document.querySelectorAll("nav a");
for (var j = 0; j < links.length; j++) {
  links[j].addEventListener("click", function () {
    console.log("Gebruiker klikt op menu-link: " + this.textContent);
  });
}

// 2. Hamburger menu: klap het menu open of dicht
var hamburger = document.getElementById("hamburger");
var nav = document.querySelector("nav");
hamburger.addEventListener("click", function () {
  nav.classList.toggle("open");
  console.log("Hamburger menu geklikt");
});

// 3. Welkomstbericht (alleen op de homepage)
var begroeting = document.getElementById("begroeting");
if (begroeting) {
  var uur = new Date().getHours();
  var tekst;
  if (uur >= 6 && uur < 12) {
    tekst = "Goedemorgen";
  } else if (uur >= 12 && uur < 18) {
    tekst = "Goedemiddag";
  } else if (uur >= 18 && uur < 24) {
    tekst = "Goedeavond";
  } else {
    tekst = "Goedenacht";
  }
  begroeting.textContent = tekst + ", welkom op mijn portfolio!";
}

// 4. Countdown naar de inleverdatum (alleen op de homepage)
var countdown = document.getElementById("countdown");
if (countdown) {
  // Pas deze datum aan naar jouw echte inleverdatum
  var inleverdatum = new Date("2027-01-29T23:59:59");

  function updateCountdown() {
    var verschil = inleverdatum - new Date();
    if (verschil <= 0) {
      countdown.textContent = "De inleverdatum is voorbij!";
      return;
    }
    var dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));
    var uren = Math.floor(verschil / (1000 * 60 * 60)) % 24;
    var minuten = Math.floor(verschil / (1000 * 60)) % 60;
    var seconden = Math.floor(verschil / 1000) % 60;
    countdown.textContent = "Nog " + dagen + " dagen, " + uren + " uur, " + minuten + " minuten en " + seconden + " seconden tot de inleverdatum.";
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}
