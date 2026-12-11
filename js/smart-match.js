document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // SMART MATCH PRODUCT DATA
    // =========================

    const products = [

        // ELECTRONICS
        {
            id: "camera",
            name: "Professional Nikon Camera",
            category: "electronics",
            price: 450,
            image: "assets/images/camera.jpg"
        },
        {
            id: "laptop",
            name: "Laptop",
            category: "electronics",
            price: 600,
            image: "assets/images/laptop.jpg"
        },
        {
            id: "tablet",
            name: "Tablet",
            category: "electronics",
            price: 300,
            image: "assets/images/tablet.jpg"
        },
        {
            id: "earbuds",
            name: "Wireless Earbuds",
            category: "electronics",
            price: 100,
            image: "assets/images/earbuds.jpg"
        },
        {
            id: "headphones",
            name: "Headphones & Mic",
            category: "electronics",
            price: 200,
            image: "assets/images/headphones.jpg"
        },

        // FURNITURE
        {
            id: "chair",
            name: "Comfortable Chair",
            category: "furniture",
            price: 150,
            image: "assets/images/chair.jpg"
        },
        {
            id: "sofa",
            name: "Sofa Set",
            category: "furniture",
            price: 500,
            image: "assets/images/sofa-set.jpg"
        },
        {
            id: "study-table",
            name: "Study Table",
            category: "furniture",
            price: 250,
            image: "assets/images/table.jpg"
        },

        // BOOKS & STUDY
        {
            id: "psychology-books",
            name: "Psychology Books",
            category: "books",
            price: 50,
            image: "assets/images/books.jpg"
        },
        {
            id: "stationery",
            name: "Study Stationery Set",
            category: "books",
            price: 40,
            image: "assets/images/stationery.jpg"
        },

        // HOME & LIVING
        {
            id: "oven",
            name: "Electric Oven",
            category: "home",
            price: 250,
            image: "assets/images/oven.jpg"
        },
        {
            id: "lamp",
            name: "Decorative Lamp",
            category: "home",
            price: 100,
            image: "assets/images/lamp.jpg"
        },

        // MUSIC
        {
            id: "guitar",
            name: "Guitar Set",
            category: "music",
            price: 300,
            image: "assets/images/guitar-set.jpg"
        },
        {
            id: "piano",
            name: "Digital Piano",
            category: "music",
            price: 500,
            image: "assets/images/piano.jpg"
        },
        {
            id: "speaker",
            name: "Bluetooth Speaker",
            category: "music",
            price: 150,
            image: "assets/images/speaker.jpg"
        },

        // FASHION
        {
            id: "onepiece",
            name: "Elegant One Piece",
            category: "fashion",
            price: 200,
            image: "assets/images/onepiece.jpg"
        },
        {
            id: "western",
            name: "Western Wear",
            category: "fashion",
            price: 180,
            image: "assets/images/western.jpg"
        },
        {
            id: "blazer",
            name: "Formal Blazer",
            category: "fashion",
            price: 250,
            image: "assets/images/blazer.jpg"
        }

    ];


    // =========================
    // GET HTML ELEMENTS
    // =========================

    const categoryInput =
        document.getElementById("match-category");

    const budgetInput =
        document.getElementById("match-budget");

    const purposeInput =
        document.getElementById("match-purpose");

    const findButton =
        document.getElementById("find-match-btn");

    const resultsContainer =
        document.getElementById("match-results");


    // =========================
    // FIND MATCH BUTTON
    // =========================

    findButton.addEventListener("click", function () {

        const selectedCategory = categoryInput.value;

        const budget = Number(budgetInput.value);

        const purpose = purposeInput.value;


        // VALIDATION

        if (!budgetInput.value || budget <= 0) {

            resultsContainer.innerHTML =
                "<p>Please enter a valid daily budget.</p>";

            budgetInput.focus();
            return;

        }


        if (!purpose) {

            resultsContainer.innerHTML =
                "<p>Please select your rental purpose.</p>";

            purposeInput.focus();
            return;

        }


        // FILTER PRODUCTS

        const matchedProducts = products.filter(function (product) {

            const categoryMatches =
                selectedCategory === "" ||
                product.category === selectedCategory;

            const budgetMatches =
                product.price <= budget;

            return categoryMatches && budgetMatches;

        });


        // DISPLAY RESULTS

        if (matchedProducts.length === 0) {

            resultsContainer.innerHTML = `
                <h3>No Matching Products Found</h3>
                <p>Try increasing your budget or selecting another category.</p>
            `;

            return;

        }


        let resultHTML = `
            <h3>
                We Found ${matchedProducts.length} Matching Products!
            </h3>

            <p>
                Purpose: ${purpose.charAt(0).toUpperCase() + purpose.slice(1)}
                | Daily Budget: ₹${budget}
            </p>

            <div class="match-result-grid">
        `;


        matchedProducts.forEach(function (product) {

            resultHTML += `

                <div class="match-result-card">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                    <h4>${product.name}</h4>

                    <p>
                        ₹${product.price} / day
                    </p>

                    <a href="product-details.html?product=${product.id}">
                        View Details ↗
                    </a>

                </div>

            `;

        });


        resultHTML += `</div>`;

        resultsContainer.innerHTML = resultHTML;

    });

});