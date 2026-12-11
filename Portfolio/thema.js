// Kleuren voor light en dark mode. De namen zijn de CSS variables uit style.css
var licht = {
  "--zwart": "black",
  "--wit": "#ffffff",
  "--grijs": "#dddddd",
  "--lichtgrijs": "#eeeeee",
  "--donkergrijs": "#444444"
};

var donker = {
  "--zwart": "#ffffff",
  "--wit": "#1e1e1e",
  "--grijs": "#333333",
  "--lichtgrijs": "#2a2a2a",
  "--donkergrijs": "#bbbbbb"
};

// Zet alle CSS variables op de kleuren van het gekozen thema
function zetThema(naam) {
  var kleuren = naam === "dark" ? donker : licht;
  for (var variabele in kleuren) {
    document.documentElement.style.setProperty(variabele, kleuren[variabele]);
  }
  localStorage.setItem("thema", naam);
}

// De knop "Toggle Mode"
function myFunction() {
  if (localStorage.getItem("thema") === "dark") {
    zetThema("light");
  } else {
    zetThema("dark");
  }
  console.log("Thema gewisseld naar: " + localStorage.getItem("thema"));
}

// Pas de bewaarde keuze meteen toe bij het laden
if (localStorage.getItem("thema") === "dark") {
  zetThema("dark");
}
