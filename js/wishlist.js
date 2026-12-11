document.addEventListener("DOMContentLoaded", function () {

    // GET SAVED WISHLIST
    let wishlist = JSON.parse(
        localStorage.getItem("rentkartWishlist")
    ) || [];


    // PRODUCT DETAILS
    const products = {

        "Professional Nikon Camera": {
            id: "camera",
            price: 450,
            image: "assets/images/camera.jpg"
        },

        "Laptop": {
            id: "laptop",
            price: 600,
            image: "assets/images/laptop.jpg"
        },

        "Tablet": {
            id: "tablet",
            price: 300,
            image: "assets/images/tablet.jpg"
        },

        "Wireless Earbuds": {
            id: "earbuds",
            price: 100,
            image: "assets/images/earbuds.jpg"
        },

        "Headphones & Mic": {
            id: "headphones",
            price: 200,
            image: "assets/images/headphones.jpg"
        },

        "Chair": {
            id: "chair",
            price: 150,
            image: "assets/images/chair.jpg"
        },

        "Sofa Set": {
            id: "sofa",
            price: 500,
            image: "assets/images/sofa-set.jpg"
        },

        "Study Table": {
            id: "study-table",
            price: 250,
            image: "assets/images/table.jpg"
        },

        "Psychology Books": {
            id: "psychology-books",
            price: 50,
            image: "assets/images/books.jpg"
        },

        "Stationery Set": {
            id: "stationery",
            price: 40,
            image: "assets/images/stationery.jpg"
        },

        "Oven": {
            id: "oven",
            price: 250,
            image: "assets/images/oven.jpg"
        },

        "Table Lamp": {
            id: "lamp",
            price: 100,
            image: "assets/images/lamp.jpg"
        },

        "Guitar": {
            id: "guitar",
            price: 300,
            image: "assets/images/guitar-set.jpg"
        },

        "Piano": {
            id: "piano",
            price: 500,
            image: "assets/images/piano.jpg"
        },

        "Speaker": {
            id: "speaker",
            price: 150,
            image: "assets/images/speaker.jpg"
        },

        "One Piece Dress": {
            id: "onepiece",
            price: 200,
            image: "assets/images/onepiece.jpg"
        },

        "Western Wear": {
            id: "western",
            price: 180,
            image: "assets/images/western.jpg"
        },

        "Blazer": {
            id: "blazer",
            price: 250,
            image: "assets/images/blazer.jpg"
        }

    };


    // DISPLAY WISHLIST
    const container =
        document.getElementById("wishlist-products");


    function displayWishlist() {

        container.innerHTML = "";

        const validWishlist = wishlist.filter(function (name) {
            return products[name];
        });

        if (validWishlist.length === 0) {

            container.innerHTML =
                "<p class='empty-wishlist'>Your wishlist is empty. Start adding your favourite products!</p>";

            return;
        }

        validWishlist.forEach(function (name) {

            const product = products[name];

            const card = document.createElement("div");

            card.className = "wishlist-card";

            card.innerHTML = `
                <img src="${product.image}" alt="${name}">

                <div class="wishlist-card-info">

                    <h3>${name}</h3>

                    <p>₹${product.price} / day</p>

                    <a href="product-details.html?product=${product.id}"
                       class="rent-btn">
                        View Details ↗️
                    </a>

                    <button type="button"
                            class="remove-wishlist-btn"
                            data-name="${name}">
                        Remove ♡
                    </button>

                </div>
            `;

            container.appendChild(card);

        });

    }


    // REMOVE PRODUCT FROM WISHLIST
    container.addEventListener("click", function (event) {

        const button = event.target.closest(".remove-wishlist-btn");

        if (!button) return;

        const productName = button.dataset.name;

        wishlist = wishlist.filter(function (name) {
            return name !== productName;
        });

        localStorage.setItem(
            "rentkartWishlist",
            JSON.stringify(wishlist)
        );

        displayWishlist();

    });


    // INITIAL DISPLAY
    displayWishlist();

});