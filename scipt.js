// Gestion du menu mobile
function hamburg(){
    const navbar = document.querySelector(".dropdown")
    navbar.style.transform = "translateY(0)"
}

function cancel(){
    const navbar = document.querySelector(".dropdown")
    navbar.style.transform = "translateY(-500px)"
}

// Animation Typewriter (Typed.js)
// Cette bibliothèque est très sensible : une seule erreur de frappe l'arrête.
var typed = new Typed(".typewriter-text", {
    strings: ["DESIGNER", "DEVELOPER", "YOUTUBER"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});