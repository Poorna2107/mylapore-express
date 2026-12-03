
// ==========================================
// SHOPPING CART
// ==========================================

// Load previously saved cart from localStorage
let cart = JSON.parse(localStorage.getItem("mylaporeCart")) || [];


// ==========================================
// SAVE CART
// ==========================================

function saveCart() {
    localStorage.setItem("mylaporeCart", JSON.stringify(cart));
}


// ==========================================
// ADD PRODUCTS TO CART
// ==========================================

function addToCart(name, price) {

    let existingProduct = cart.find(function(product) {
        return product.name === name;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();
}


// ==========================================
// UPDATE CART DISPLAY
// ==========================================

function updateCart() {

    let totalItems = 0;
    let totalPrice = 0;

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(function(product, index) {

        totalItems += product.quantity;

        totalPrice += product.price * product.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h4>${product.name}</h4>
                    <p>₹${product.price}</p>
                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${index}, -1)">
                        −
                    </button>

                    <span>${product.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                </div>

                <strong>
                    ₹${product.price * product.quantity}
                </strong>

            </div>
        `;

    });

    // Update cart count
    document.getElementById("cart-count").textContent = totalItems;

    // Update total price
    document.getElementById("cart-total").textContent = totalPrice;

    // Save cart whenever it changes
    saveCart();

}


// ==========================================
// CHANGE PRODUCT QUANTITY
// ==========================================

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


// ==========================================
// OPEN SHOPPING CART
// ==========================================

function openCart() {

    document.getElementById("shopping-cart").scrollIntoView({
        behavior: "smooth"
    });

}


// ==========================================
// SEARCH PRODUCTS
// ==========================================

function searchProducts() {

    let searchInput = document.getElementById("searchInput").value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        let productName = product.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchInput)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}


// ==========================================
// RESTORE CART WHEN WEBSITE OPENS
// ==========================================

updateCart();
