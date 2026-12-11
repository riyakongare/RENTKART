document.addEventListener("DOMContentLoaded", function () {

    // GET SAVED INTERESTED PRODUCTS
    const interestedProducts = JSON.parse(
        localStorage.getItem("rentkartBuyInterest")
    ) || [];

    // PRODUCT DETAILS
    const products = {

        camera: {
            name: "Professional Nikon Camera",
            price: 450,
            image: "assets/images/camera.jpg"
        },

        laptop: {
            name: "Laptop",
            price: 600,
            image: "assets/images/laptop.jpg"
        },

        tablet: {
            name: "Tablet",
            price: 300,
            image: "assets/images/tablet.jpg"
        },

        earbuds: {
            name: "Wireless Earbuds",
            price: 100,
            image: "assets/images/earbuds.jpg"
        },

        headphones: {
            name: "Headphones & Mic",
            price: 200,
            image: "assets/images/headphones.jpg"
        },

        chair: {
            name: "Chair",
            price: 150,
            image: "assets/images/chair.jpg"
        },

        sofa: {
            name: "Sofa Set",
            price: 500,
            image: "assets/images/sofa-set.jpg"
        },

        "study-table": {
            name: "Study Table",
            price: 250,
            image: "assets/images/table.jpg"
        },

        "psychology-books": {
            name: "Psychology Books",
            price: 50,
            image: "assets/images/books.jpg"
        },

        stationery: {
            name: "Stationery Set",
            price: 40,
            image: "assets/images/stationery.jpg"
        },

        oven: {
            name: "Oven",
            price: 250,
            image: "assets/images/oven.jpg"
        },

        lamp: {
            name: "Table Lamp",
            price: 100,
            image: "assets/images/lamp.jpg"
        },

        guitar: {
            name: "Guitar",
            price: 300,
            image: "assets/images/guitar-set.jpg"
        },

        piano: {
            name: "Piano",
            price: 500,
            image: "assets/images/piano.jpg"
        },

        speaker: {
            name: "Speaker",
            price: 150,
            image: "assets/images/speaker.jpg"
        },

        onepiece: {
            name: "One Piece Dress",
            price: 200,
            image: "assets/images/onepiece.jpg"
        },

        western: {
            name: "Western Wear",
            price: 180,
            image: "assets/images/western.jpg"
        },

        blazer: {
            name: "Blazer",
            price: 250,
            image: "assets/images/blazer.jpg"
        }

    };


    // DISPLAY INTERESTED PRODUCTS
    const container = document.getElementById("buy-interest-list");

    if (!container) return;

    container.innerHTML = "";

    const validProducts = interestedProducts.filter(function (id) {
        return products[id];
    });

    if (validProducts.length === 0) {

        container.innerHTML =
            "<p>You haven't saved any products yet. Explore products and click Rent Before You Buy!</p>";

        return;
    }

    validProducts.forEach(function (id) {

        const product = products[id];

        const card = document.createElement("div");

        card.className = "buy-interest-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h4>${product.name}</h4>

            <p>₹${product.price} / day</p>

            <a href="product-details.html?product=${id}" class="rent-btn">
                View Details ↗️
            </a>
        `;

        container.appendChild(card);

    });

});