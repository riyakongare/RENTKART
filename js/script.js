/* =========================
   RENTKART - WISHLIST
========================= */

// Get saved wishlist
let wishlist = JSON.parse(
    localStorage.getItem("rentkartWishlist")
) || [];


// =========================
// UPDATE WISHLIST BUTTONS
// =========================

function updateWishlistButtons() {

    const wishlistButtons =
        document.querySelectorAll(".wishlist-btn");

    wishlistButtons.forEach(function (button) {

        const productCard = button.closest(".product-card");

        if (!productCard) return;

        const productName =
            productCard.querySelector("h3").textContent.trim();

        if (wishlist.includes(productName)) {

            button.classList.add("active");
            button.textContent = "♥";
            button.setAttribute("aria-pressed", "true");

        } else {

            button.classList.remove("active");
            button.textContent = "♡";
            button.setAttribute("aria-pressed", "false");

        }

    });

}


// =========================
// SAVE WISHLIST
// =========================

function saveWishlist() {

    localStorage.setItem(
        "rentkartWishlist",
        JSON.stringify(wishlist)
    );

}


// =========================
// WISHLIST CLICK EVENT
// =========================

document.addEventListener("click", function (event) {

    const button = event.target.closest(".wishlist-btn");

    if (!button) return;

    const productCard = button.closest(".product-card");

    if (!productCard) return;

    const productName =
        productCard.querySelector("h3").textContent.trim();


    if (wishlist.includes(productName)) {

        // Remove from wishlist
        wishlist = wishlist.filter(function (item) {
            return item !== productName;
        });

    } else {

        // Add to wishlist
        wishlist.push(productName);

    }


    saveWishlist();

    updateWishlistButtons();

});


// Initial update
updateWishlistButtons();