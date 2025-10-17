
function showCategory(category) {
    // Hide welcome section
    document.getElementById("welcome").style.display = "none";

    // Hide all product sections
    let sections = document.querySelectorAll(".products-section");
    sections.forEach(sec => sec.style.display = "none");

    // Show the selected category
    let selected = document.getElementById(category);
    if (selected) {
        selected.style.display = "block";
    } else {
        console.error("Category not found:", category);
    }

    // Optional: scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
