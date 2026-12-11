// Haal de waarde van een cookie op (of "" als hij er niet is)
function leesCookie(naam) {
  var delen = document.cookie.split("; ");
  for (var i = 0; i < delen.length; i++) {
    var stukje = delen[i].split("=");
    if (stukje[0] === naam) {
      return stukje[1];
    }
  }
  return "";
}

// Alleen vragen als er nog geen cookie is
if (leesCookie("cookiesAccepted") !== "ja") {
  var cookiesAccepted = confirm("Deze website gebruikt cookies. Accepteer je cookies?");

  while (cookiesAccepted === false) {
    cookiesAccepted = confirm("Je moet cookies accepteren om deze website te gebruiken. Accepteer je cookies?");
  }

  // Bewaar de keuze 365 dagen
  document.cookie = "cookiesAccepted=ja; max-age=31536000; path=/";
  console.log("De gebruiker heeft de cookie-popup geaccepteerd.");
} else {
  console.log("Cookies waren al geaccepteerd, popup overgeslagen.");
}
