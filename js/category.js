document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // RENTKART CATEGORY PRODUCTS
    // =========================

    const products = {

        // ELECTRONICS
        electronics: [
            {
                id: "camera",
                name: "Professional Nikon Camera",
                price: 450,
                image: "assets/images/camera.jpg",
                condition: "Like New"
            },
            {
                id: "laptop",
                name: "Laptop",
                price: 600,
                image: "assets/images/laptop.jpg",
                condition: "Good"
            },
            {
                id: "tablet",
                name: "Tablet",
                price: 300,
                image: "assets/images/tablet.jpg",
                condition: "Like New"
            },
            {
                id: "earbuds",
                name: "Wireless Earbuds",
                price: 100,
                image: "assets/images/earbuds.jpg",
                condition: "Good"
            },
            {
                id: "headphones",
                name: "Headphones & Mic",
                price: 200,
                image: "assets/images/headphones.jpg",
                condition: "Good"
            }
        ],

        // FURNITURE
        furniture: [
            {
                id: "chair",
                name: "Comfortable Chair",
                price: 150,
                image: "assets/images/chair.jpg",
                condition: "Good"
            },
            {
                id: "sofa",
                name: "Sofa Set",
                price: 500,
                image: "assets/images/sofa-set.jpg",
                condition: "Like New"
            },
            {
                id: "study-table",
                name: "Study Table",
                price: 250,
                image: "assets/images/table.jpg",
                condition: "Good"
            }
        ],

        // BOOKS & STUDY
        books: [
            {
                id: "psychology-books",
                name: "Psychology Books",
                price: 50,
                image: "assets/images/books.jpg",
                condition: "Fair"
            },
            {
                id: "stationery",
                name: "Study Stationery Set",
                price: 40,
                image: "assets/images/stationery.jpg",
                condition: "Good"
            }
        ],

        // HOME & LIVING
        home: [
            {
                id: "oven",
                name: "Electric Oven",
                price: 250,
                image: "assets/images/oven.jpg",
                condition: "Good"
            },
            {
                id: "lamp",
                name: "Decorative Lamp",
                price: 100,
                image: "assets/images/lamp.jpg",
                condition: "Like New"
            }
        ],

        // MUSIC
        music: [
            {
                id: "guitar",
                name: "Guitar Set",
                price: 300,
                image: "assets/images/guitar-set.jpg",
                condition: "Good"
            },
            {
                id: "piano",
                name: "Digital Piano",
                price: 500,
                image: "assets/images/piano.jpg",
                condition: "Like New"
            },
            {
                id: "speaker",
                name: "Bluetooth Speaker",
                price: 150,
                image: "assets/images/speaker.jpg",
                condition: "Good"
            }
        ],

        // FASHION
        fashion: [
            {
                id: "onepiece",
                name: "Elegant One Piece",
                price: 200,
                image: "assets/images/onepiece.jpg",
                condition: "Like New"
            },
            {
                id: "western",
                name: "Western Wear",
                price: 180,
                image: "assets/images/western.jpg",
                condition: "Good"
            },
            {
                id: "blazer",
                name: "Formal Blazer",
                price: 250,
                image: "assets/images/blazer.jpg",
                condition: "Like New"
            }
        ]

    };


    // =========================
    // GET SELECTED CATEGORY
    // =========================

    const params = new URLSearchParams(window.location.search);

    const category = params.get("category");

    const categoryTitle = document.getElementById("category-title");
    const categoryDescription = document.getElementById("category-description");
    const productContainer = document.getElementById("category-products");


    const categoryNames = {
        electronics: "Electronics",
        furniture: "Furniture",
        books: "Books & Study",
        home: "Home & Living",
        music: "Music & Audio",
        fashion: "Fashion & Occasion Wear"
    };


    // =========================
    // DISPLAY CATEGORY PRODUCTS
    // =========================

    if (products[category]) {

        categoryTitle.textContent = categoryNames[category];

        categoryDescription.textContent =
            "Explore products available for rent in " +
            categoryNames[category] + ".";

        products[category].forEach(function (product) {

            const card = document.createElement("div");

            card.className = "product-card";

            card.innerHTML = `
                <button class="wishlist-btn"
                    type="button"
                    aria-label="Add to wishlist">
                    ♡
                </button>

                <img src="${product.image}"
                    alt="${product.name}"
                    class="product-image">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="product-condition">
                        Condition: ${product.condition}
                    </p>

                    <p class="product-price">
                        ₹${product.price}
                        <span>/ day</span>
                    </p>

                    <a href="product-details.html?product=${product.id}"
                        class="rent-btn">
                        View Details
                    </a>

                </div>
            `;

            productContainer.appendChild(card);

        });

    } else {

        categoryTitle.textContent = "Category Not Found";

        categoryDescription.textContent =
            "Please go back and select a valid category.";

    }

});