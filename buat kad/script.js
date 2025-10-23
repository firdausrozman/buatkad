// Function utk handle Flip kad u
function flipCard(event) {
    event.currentTarget.closest('.card').classList.toggle('flip');
}
// Function utk display Flip Card kau
document.addEventListener("DOMContentLoaded", function () {
    const splashScreen = document.getElementById("splash-screen");
    const mainContent = document.getElementById("main-content");
    const footerContent = document.getElementById("footer-content");

    setTimeout(function () {
        splashScreen.style.display = "none";
        mainContent.style.display = "block";
        footerContent.style.display = "block";
    }, 4000); // Adjust Masa Ikut Selera
});