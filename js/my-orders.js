document.addEventListener("DOMContentLoaded", function () {

    const ordersList = document.getElementById("my-orders-list");

    const orders = JSON.parse(
        localStorage.getItem("rentkartOrders")
    ) || [];

    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="empty-rentals">
                <h2>No Orders Yet!</h2>
                <p>Your placed orders will appear here.</p>
                <a href="index.html#explore" class="rent-btn">
                    Explore Products
                </a>
            </div>
        `;
        return;
    }

    orders.forEach(function (order) {

        const card = document.createElement("div");
        card.className = "rental-booking-card";

        const image = document.createElement("img");
        image.src = order.image;
        image.alt = order.productName;
        image.className = "rental-booking-image";

        const details = document.createElement("div");
        details.className = "rental-booking-details";

        const title = document.createElement("h2");
        title.textContent = order.productName;

        const orderId = document.createElement("p");
        orderId.textContent = "Order ID: " + order.orderId;

        const dates = document.createElement("p");
        dates.textContent =
            "Rental Dates: " + order.startDate + " to " + order.endDate;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + order.rentalDays + " days";

        const total = document.createElement("h3");
        total.textContent =
            "Total: ₹" + order.totalAmount.toLocaleString("en-IN");

        const status = document.createElement("span");
        status.className = "rental-status";
        status.textContent = order.orderStatus;

        const tracking = document.createElement("p");
        tracking.className = "order-tracking-status";

        const timeline = document.createElement("div");
        timeline.className = "order-timeline";

        timeline.innerHTML = `
            <div class="timeline-step completed">
                <span>✓</span>
                <p>Order Placed</p>
            </div>
            <div class="timeline-line"></div>
            <div class="timeline-step">
                <span>2</span>
                <p>Packed</p>
            </div>
            <div class="timeline-line"></div>
            <div class="timeline-step">
                <span>3</span>
                <p>Shipped</p>
            </div>
            <div class="timeline-line"></div>
            <div class="timeline-step">
                <span>4</span>
                <p>Delivered</p>
            </div>
        `;

        const cancelButton = document.createElement("button");
        cancelButton.textContent = "Cancel Order";
        cancelButton.className = "cancel-rental-btn";

        if (order.orderStatus === "Cancelled") {
            tracking.textContent = "❌ Order cancelled successfully";
            timeline.style.display = "none";
            cancelButton.textContent = "Order Cancelled";
            cancelButton.disabled = true;
        } else {
            tracking.textContent = "📦 Order placed successfully";
        }

        cancelButton.addEventListener("click", function () {

            const confirmCancel = confirm(
                "Are you sure you want to cancel this order?"
            );

            if (confirmCancel) {

                order.orderStatus = "Cancelled";

                localStorage.setItem(
                    "rentkartOrders",
                    JSON.stringify(orders)
                );

                status.textContent = "Cancelled";
                tracking.textContent = "❌ Order cancelled successfully";

                timeline.style.display = "none";

                cancelButton.textContent = "Order Cancelled";
                cancelButton.disabled = true;
            }
        });

        details.appendChild(title);
        details.appendChild(orderId);
        details.appendChild(dates);
        details.appendChild(duration);
        details.appendChild(total);
        details.appendChild(status);
        details.appendChild(tracking);
        details.appendChild(timeline);
        details.appendChild(cancelButton);

        card.appendChild(image);
        card.appendChild(details);

        ordersList.appendChild(card);

    });

});