// Automatically display the current year in the footer
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Display a message when the website loads
console.log("Welcome to my professional resume website!");

// Smooth navigation for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigating to:", this.getAttribute("href"));
    });
});