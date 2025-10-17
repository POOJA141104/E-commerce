// Simple Search Function for ShopMart
function simpleSearch() {
    // Get the search input value
    let searchText = document.getElementById('searchInput').value;
    
    // Convert to lowercase for case-insensitive search
    searchText = searchText.toLowerCase();
    
    // Get all product cards on the page
    let allProducts = document.getElementsByClassName('product-card');
    
    // Variable to count how many products are found
    let foundProducts = 0;
    
    // Loop through each product card
    for (let i = 0; i < allProducts.length; i++) {
        // Get the product name from the current card
        let productNameElement = allProducts[i].getElementsByClassName('product-name')[0];
        let productName = productNameElement.textContent || productNameElement.innerText;
        
        // Convert product name to lowercase
        productName = productName.toLowerCase();
        
        // Check if the product name includes the search text
        if (productName.indexOf(searchText) > -1) {
            // Show the product card
            allProducts[i].style.display = 'block';
            foundProducts++;
        } else {
            // Hide the product card
            allProducts[i].style.display = 'none';
        }
    }
    
    // Get all section titles
    let sections = document.getElementsByClassName('products-section');
    
    // Show/hide sections based on search
    for (let i = 0; i < sections.length; i++) {
        if (searchText === '') {
            sections[i].style.display = 'block';
        } else {
            sections[i].style.display = 'none';
        }
    }
    
    // Handle welcome section
    let welcomeSection = document.getElementById('welcome');
    if (welcomeSection) {
        if (searchText === '') {
            welcomeSection.style.display = 'block';
        } else {
            welcomeSection.style.display = 'block';
        }
    }
}

// Alternative: You can also add this function if you want a search button
function searchProducts() {
    simpleSearch();
}