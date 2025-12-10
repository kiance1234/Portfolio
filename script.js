// Toggle hamburger menu
function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("hidden");
}

// Show Sections
function showSection(id) {
    const menu = document.getElementById("menu");
    menu.classList.add("hidden"); // close menu automatically

    const sections = document.querySelectorAll(".card, .hero"); // include home/hero section

    sections.forEach(section => {
        if (section.id === id) {
            section.classList.remove("hidden");
            section.classList.add("fade-in");
        } else {
            section.classList.add("hidden");
            section.classList.remove("fade-in");
        }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Feedback form submission
document.getElementById("feedbackForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you for your feedback!");
    e.target.reset();
});

// Event listeners
document.getElementById("hamburger").addEventListener("click", toggleMenu);
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        const sectionId = link.getAttribute("data-section");
        showSection(sectionId);
    });
});

// Show home section on page load
showSection("home");
