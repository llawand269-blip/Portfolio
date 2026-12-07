// Wissel tussen light en dark mode en onthoud de keuze
function myFunction() {
  var isDark = document.body.classList.toggle("dark");
  localStorage.setItem("thema", isDark ? "dark" : "light");
}

// Pas de bewaarde keuze toe zodra de pagina geladen is
// (het script staat in de head, dus body bestaat nog niet meteen)
document.addEventListener("DOMContentLoaded", function () {
  if (localStorage.getItem("thema") === "dark") {
    document.body.classList.add("dark");
  }
});
