var plaatjes = document.querySelectorAll("img");
for (var i = 0; i < plaatjes.length; i++) {
  plaatjes[i].addEventListener("mouseover", function () {
    console.log("Gebruiker hovert over plaatje: " + this.alt);
  });
}

var links = document.querySelectorAll("nav a");
for (var j = 0; j < links.length; j++) {
  links[j].addEventListener("click", function () {
    console.log("Gebruiker klikt op menu-link: " + this.textContent);
  });
}

var hamburger = document.getElementById("hamburger");
var nav = document.querySelector("nav");
hamburger.addEventListener("click", function () {
  nav.classList.toggle("open");
  console.log("Hamburger menu geklikt");
});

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

var countdown = document.getElementById("countdown");
if (countdown) {
  var inleverdatum = new Date("2026-12-15T23:59:00");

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
