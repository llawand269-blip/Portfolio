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

function zetThema(naam) {
  var kleuren = naam === "dark" ? donker : licht;
  for (var variabele in kleuren) {
    document.documentElement.style.setProperty(variabele, kleuren[variabele]);
  }
  localStorage.setItem("thema", naam);
}

function myFunction() {
  if (localStorage.getItem("thema") === "dark") {
    zetThema("light");
  } else {
    zetThema("dark");
  }
  console.log("Thema gewisseld naar: " + localStorage.getItem("thema"));
}

if (localStorage.getItem("thema") === "dark") {
  zetThema("dark");
}
