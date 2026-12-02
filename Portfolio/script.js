alert("Welcome to my portfolio!");

// confirm() geeft true (OK) of false (Annuleren) terug
let cookiesAccepted = confirm("Deze website gebruikt cookies. Accepteer je cookies?");

// Zolang de gebruiker weigert, blijft de vraag terugkomen
while (cookiesAccepted === false) {
    cookiesAccepted = confirm("Je moet cookies accepteren om deze website te gebruiken. Accepteer je cookies?");
}

// Hier kom je pas als er op OK is geklikt
console.log("De gebruiker heeft de cookie-popup geaccepteerd.");
alert("Bedankt voor het accepteren van cookies!");
