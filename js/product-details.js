document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // PRODUCT DETAILS
    // =========================

    const products = {

        // ELECTRONICS
        camera: {
            name: "Professional Nikon Camera",
            price: 450,
            image: "assets/images/camera.jpg",
            condition: "Like New",
            description: "Excellent condition. Carefully inspected and tested before every rental."
        },

        laptop: {
            name: "Laptop",
            price: 600,
            image: "assets/images/laptop.jpg",
            condition: "Like New",
            description: "Well-maintained laptop, tested and ready for use."
        },

        tablet: {
            name: "Tablet",
            price: 300,
            image: "assets/images/tablet.jpg",
            condition: "Good",
            description: "Fully functional tablet with minor signs of regular use."
        },

        earbuds: {
            name: "Wireless Earbuds",
            price: 100,
            image: "assets/images/earbuds.jpg",
            condition: "Good",
            description: "Well-maintained earbuds, tested for sound quality and performance."
        },

        headphones: {
            name: "Headphones & Mic",
            price: 200,
            image: "assets/images/headphones.jpg",
            condition: "Good",
            description: "Well maintained product with minor signs of regular use. Fully tested."
        },

        // FURNITURE
        chair: {
            name: "Chair",
            price: 150,
            image: "assets/images/chair.jpg",
            condition: "Good",
            description: "Comfortable and sturdy chair, maintained for regular use."
        },

        sofa: {
            name: "Sofa Set",
            price: 500,
            image: "assets/images/sofa-set.jpg",
            condition: "Good",
            description: "Well-maintained sofa set with comfortable seating."
        },

        "study-table": {
            name: "Study Table",
            price: 250,
            image: "assets/images/table.jpg",
            condition: "Good",
            description: "Spacious and sturdy study table suitable for everyday use."
        },

        // BOOKS & STATIONERY
        "psychology-books": {
            name: "Psychology Books",
            price: 50,
            image: "assets/images/books.jpg",
            condition: "Fair",
            description: "Books are readable and usable, with some visible signs of previous use."
        },

        stationery: {
            name: "Stationery Set",
            price: 40,
            image: "assets/images/stationery.jpg",
            condition: "Good",
            description: "Useful stationery items maintained in good usable condition."
        },

        // HOME & LIVING
        oven: {
            name: "Oven",
            price: 250,
            image: "assets/images/oven.jpg",
            condition: "Good",
            description: "Fully functional oven, inspected and tested before rental."
        },

        lamp: {
            name: "Table Lamp",
            price: 100,
            image: "assets/images/lamp.jpg",
            condition: "Good",
            description: "Well-maintained lamp suitable for home and study spaces."
        },

        // MUSIC
        guitar: {
            name: "Guitar",
            price: 300,
            image: "assets/images/guitar-set.jpg",
            condition: "Good",
            description: "Well-maintained guitar, suitable for practice and music sessions."
        },

        piano: {
            name: "Piano",
            price: 500,
            image: "assets/images/piano.jpg",
            condition: "Like New",
            description: "Piano in excellent working condition, tested before rental."
        },

        speaker: {
            name: "Speaker",
            price: 150,
            image: "assets/images/speaker.jpg",
            condition: "Good",
            description: "Tested speaker with clear sound and good performance."
        },

        // FASHION
        onepiece: {
            name: "One Piece Dress",
            price: 200,
            image: "assets/images/onepiece.jpg",
            condition: "Like New",
            description: "Fashionable outfit maintained in excellent wearable condition."
        },

        western: {
            name: "Western Wear",
            price: 180,
            image: "assets/images/western.jpg",
            condition: "Good",
            description: "Stylish western wear, cleaned and maintained before rental."
        },

        blazer: {
            name: "Blazer",
            price: 250,
            image: "assets/images/blazer.jpg",
            condition: "Like New",
            description: "Elegant blazer maintained in excellent condition for special occasions."
        }

    };


    // =========================
    // GET PRODUCT FROM URL
    // =========================

    const params = new URLSearchParams(window.location.search);

    const productId = params.get("product") || "camera";

    const product = products[productId] || products.camera;


    // =========================
    // DISPLAY PRODUCT
    // =========================

    document.getElementById("detail-name").textContent = product.name;

    document.getElementById("detail-image").src = product.image;

    document.getElementById("detail-image").alt = product.name;

    document.getElementById("detail-price").innerHTML =
        `₹${product.price} <small>/ day</small>`;


    // =========================
    // PRODUCT CONDITION
    // =========================

    document.getElementById("detail-condition").textContent =
        product.condition;

    document.getElementById("condition-description").textContent =
        product.description;


    // =========================
    // RENT BEFORE YOU BUY
    // =========================

    const buyInterestButton =
        document.getElementById("buy-interest-btn");

    if (buyInterestButton) {

        buyInterestButton.addEventListener("click", function () {

            let interestedProducts = JSON.parse(
                localStorage.getItem("rentkartBuyInterest")
            ) || [];

            if (!interestedProducts.includes(productId)) {

                interestedProducts.push(productId);

                localStorage.setItem(
                    "rentkartBuyInterest",
                    JSON.stringify(interestedProducts)
                );

            }

            alert(
                "Your interest in " + product.name +
                " has been saved! You can explore this product before deciding to buy."
            );

        });

    }


    // =========================
    // RENT CALCULATOR
    // =========================

    const startDate = document.getElementById("start-date");

    const endDate = document.getElementById("end-date");

    const button = document.getElementById("calculate-btn");

    const rentalDays = document.getElementById("rental-days");

    const rentalAmount = document.getElementById("rental-amount");

    const depositAmount = document.getElementById("security-deposit");

    const totalAmount = document.getElementById("total-amount");

    const deposit = 1000;


    // =========================
    // SET MINIMUM DATE
    // =========================

    const today = new Date();

    const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    startDate.min = todayString;

    endDate.min = todayString;


    // =========================
    // AVAILABILITY CALENDAR
    // =========================

    const availabilityDate =
        document.getElementById("availability-date");

    const availabilityMessage =
        document.getElementById("availability-message");

    const availabilityStatus =
        document.querySelector(".availability-status");

    availabilityDate.min = todayString;

    availabilityDate.addEventListener("change", function () {

        const selectedDate = availabilityDate.value;

        if (!selectedDate) {

            availabilityMessage.textContent =
                "Please select a date.";

            return;
        }

        if (selectedDate < todayString) {

            availabilityMessage.textContent =
                "Please select a future date.";

            availabilityStatus.textContent =
                "Date unavailable";

            return;
        }

        availabilityMessage.textContent =
            "Good news! " + selectedDate +
            " is currently available for " + product.name + ".";

        availabilityStatus.textContent =
            "✓ Available for rental";

    });


    // =========================
    // UPDATE END DATE MINIMUM
    // =========================

    startDate.addEventListener("change", function () {

        endDate.min = startDate.value;

        if (endDate.value && endDate.value < startDate.value) {

            endDate.value = "";

        }

    });


    // =========================
    // CALCULATE RENT
    // =========================

    button.addEventListener("click", function () {

        if (!startDate.value || !endDate.value) {

            alert("Please select both rental dates.");

            return;

        }

        const start = new Date(startDate.value + "T00:00:00");

        const end = new Date(endDate.value + "T00:00:00");

        if (end < start) {

            alert("End date cannot be before start date.");

            return;

        }

        const difference = end.getTime() - start.getTime();

        const days = Math.round(
            difference / (1000 * 60 * 60 * 24)
        ) + 1;

        const rent = days * product.price;

        const total = rent + deposit;


        rentalDays.textContent =
            days + (days === 1 ? " day" : " days");

        rentalAmount.textContent =
            "₹" + rent.toLocaleString("en-IN");

        depositAmount.textContent =
            "₹" + deposit.toLocaleString("en-IN");

        totalAmount.textContent =
            "₹" + total.toLocaleString("en-IN");


        console.log("Product:", product.name);

        console.log("Condition:", product.condition);

        console.log("Daily Price:", product.price);

        console.log("Rental Days:", days);

        console.log("Rental Amount:", rent);

        console.log("Estimated Total:", total);

    });


    // =========================
    // RENTAL EXTENSION
    // =========================

    const extensionDays =
        document.getElementById("extension-days");

    const extendButton =
        document.getElementById("extend-rental-btn");

    const extensionResult =
        document.getElementById("extension-result");

    extendButton.addEventListener("click", function () {

        const extraDays = Number(extensionDays.value);

        if (!Number.isInteger(extraDays) || extraDays < 1) {

            extensionResult.textContent =
                "Please enter at least 1 additional day.";

            return;
        }

        const extraRent = extraDays * product.price;

        extensionResult.textContent =
            "Additional Rent: ₹" +
            extraRent.toLocaleString("en-IN") +
            " for " + extraDays +
            (extraDays === 1 ? " extra day." : " extra days.");

    });


    // =========================
    // RETURN REMINDER
    // =========================

    const reminderDate =
        document.getElementById("reminder-date");

    const reminderButton =
        document.getElementById("set-reminder-btn");

    const reminderMessage =
        document.getElementById("reminder-message");

    reminderDate.min = todayString;

    reminderButton.addEventListener("click", function () {

        const selectedDate = reminderDate.value;

        if (!selectedDate) {

            reminderMessage.textContent =
                "Please select your return date.";

            return;
        }

        if (selectedDate < todayString) {

            reminderMessage.textContent =
                "Please select a future return date.";

            return;
        }

        const reminder = {
            product: product.name,
            returnDate: selectedDate
        };

        localStorage.setItem(
            "rentkartReturnReminder",
            JSON.stringify(reminder)
        );

        reminderMessage.textContent =
            "Reminder set! Please return " +
            product.name + " on " + selectedDate + ".";

    });
    // =========================
    // BOOK RENTAL
    // =========================

    const bookRentalButton =
        document.getElementById("book-rental-btn");

    bookRentalButton.addEventListener("click", function () {

        if (!startDate.value || !endDate.value) {
            alert("Please select rental start and end dates first.");
            return;
        }

        const start = new Date(startDate.value + "T00:00:00");
        const end = new Date(endDate.value + "T00:00:00");

        if (startDate.value < todayString) {
            alert("Please select a valid future start date.");
            return;
        }

        if (end < start) {
            alert("Return date cannot be before rental start date.");
            return;
        }

        const difference = end.getTime() - start.getTime();

        const days = Math.round(
            difference / (1000 * 60 * 60 * 24)
        ) + 1;

        const rent = days * product.price;
        const total = rent + deposit;

        const booking = {
            bookingId: Date.now(),
            productId: productId,
            productName: product.name,
            image: product.image,
            dailyPrice: product.price,
            startDate: startDate.value,
            endDate: endDate.value,
            rentalDays: days,
            rentalAmount: rent,
            securityDeposit: deposit,
            totalAmount: total,
            bookingStatus: "Confirmed"
        };

        let bookings = JSON.parse(
            localStorage.getItem("rentkartBookings")
        ) || [];

        bookings.push(booking);

        localStorage.setItem(
            "rentkartBookings",
            JSON.stringify(bookings)
        );

        alert(
            "Rental booked successfully!\n\n" +
            "Product: " + product.name +
            "\nRental Days: " + days +
            "\nTotal Amount: ₹" + total.toLocaleString("en-IN")
        );

        window.location.href = "my-rentals.html";

    });

});