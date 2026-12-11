document.addEventListener("DOMContentLoaded", function () {

    const checkoutDetails = document.getElementById("checkout-details");

    const bookings = JSON.parse(
        localStorage.getItem("rentkartBookings")
    ) || [];

    if (bookings.length === 0) {
        checkoutDetails.innerHTML = `
            <h2>No rental found.</h2>
            <a href="my-rentals.html">Go to My Rentals</a>
        `;
        return;
    }

    bookings.forEach(function (booking) {

        const card = document.createElement("div");
        card.className = "rental-booking-card";

        card.innerHTML = `
            <img src="${booking.image}" class="rental-booking-image"
                 alt="${booking.productName}">

            <div class="rental-booking-details">
                <h2>${booking.productName}</h2>
                <p>Rental Dates: ${booking.startDate} to ${booking.endDate}</p>
                <p>Duration: ${booking.rentalDays} days</p>
                <p>Rental Amount: ₹${booking.rentalAmount.toLocaleString("en-IN")}</p>
                <p>Security Deposit: ₹${booking.securityDeposit.toLocaleString("en-IN")}</p>
                <h3>Grand Total: ₹${booking.totalAmount.toLocaleString("en-IN")}</h3>
            </div>
        `;

        checkoutDetails.appendChild(card);

    });

    const placeOrderButton = document.createElement("button");

    placeOrderButton.textContent = "Place Order";
    placeOrderButton.className = "rent-btn";

    placeOrderButton.addEventListener("click", function () {

        let orders = JSON.parse(
            localStorage.getItem("rentkartOrders")
        ) || [];

        bookings.forEach(function (booking) {

            booking.orderId = "RK" + Date.now() +
                Math.floor(Math.random() * 1000);

            booking.orderStatus = "Order Placed";

            orders.push(booking);

        });

        localStorage.setItem(
            "rentkartOrders",
            JSON.stringify(orders)
        );

        localStorage.removeItem("rentkartBookings");

        alert("Your order has been placed successfully!");

        window.location.href = "order-success.html";

    });

    checkoutDetails.appendChild(placeOrderButton);

});