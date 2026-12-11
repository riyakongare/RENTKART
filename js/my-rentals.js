document.addEventListener("DOMContentLoaded", function () {

    const rentalsList = document.getElementById("my-rentals-list");

    // GET SAVED BOOKINGS
    function getBookings() {
        return JSON.parse(
            localStorage.getItem("rentkartBookings")
        ) || [];
    }

    // DISPLAY BOOKINGS
    function displayBookings() {

        const bookings = getBookings();

        rentalsList.innerHTML = "";

        if (bookings.length === 0) {

            rentalsList.innerHTML = `
                <div class="empty-rentals">
                    <h2>No Rentals Yet!</h2>
                    <p>You haven't booked any products yet.</p>
                    <a href="index.html#explore" class="rent-btn">
                        Explore Products
                    </a>
                </div>
            `;

            return;
        }

        bookings.forEach(function (booking) {

            const card = document.createElement("div");

            card.className = "rental-booking-card";

            const image = document.createElement("img");
            image.src = booking.image;
            image.alt = booking.productName;
            image.className = "rental-booking-image";

            const details = document.createElement("div");
            details.className = "rental-booking-details";

            const title = document.createElement("h2");
            title.textContent = booking.productName;

            const bookingId = document.createElement("p");
            bookingId.textContent =
                "Booking ID: " + booking.bookingId;

            const dates = document.createElement("p");
            dates.textContent =
                "Rental: " + booking.startDate +
                " to " + booking.endDate;

            const duration = document.createElement("p");
            duration.textContent =
                "Duration: " + booking.rentalDays + " days";

            const amount = document.createElement("p");
            amount.textContent =
                "Rental Amount: ₹" +
                booking.rentalAmount.toLocaleString("en-IN");

            const deposit = document.createElement("p");
            deposit.textContent =
                "Security Deposit: ₹" +
                booking.securityDeposit.toLocaleString("en-IN");

            const total = document.createElement("h3");
            total.textContent =
                "Total: ₹" +
                booking.totalAmount.toLocaleString("en-IN");

            const status = document.createElement("span");
            status.className = "rental-status";
            status.textContent = booking.bookingStatus;

            const cancelButton = document.createElement("button");
            cancelButton.type = "button";
            cancelButton.className = "cancel-rental-btn";
            cancelButton.textContent = "Cancel Booking";

            cancelButton.addEventListener("click", function () {

                const confirmCancel = confirm(
                    "Are you sure you want to cancel this booking?"
                );

                if (!confirmCancel) {
                    return;
                }

                const updatedBookings = getBookings().filter(
                    function (item) {
                        return item.bookingId !== booking.bookingId;
                    }
                );

                localStorage.setItem(
                    "rentkartBookings",
                    JSON.stringify(updatedBookings)
                );

                alert("Your booking has been cancelled.");

                displayBookings();

            });

            details.appendChild(title);
            details.appendChild(bookingId);
            details.appendChild(dates);
            details.appendChild(duration);
            details.appendChild(amount);
            details.appendChild(deposit);
            details.appendChild(total);
            details.appendChild(status);
            details.appendChild(cancelButton);
            details.appendChild(status);

            const checkoutButton = document.createElement("button");

            checkoutButton.textContent = "Proceed to Checkout";
            checkoutButton.className = "rent-btn";

            checkoutButton.addEventListener("click", function () {
                window.location.href = "checkout.html";
            });

            details.appendChild(checkoutButton);

            card.appendChild(image);
            card.appendChild(details);

            rentalsList.appendChild(card);

        });

    }

    displayBookings();

});