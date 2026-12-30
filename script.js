// Food Details
const foods = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 },
    { id: 6, name: "Chicken Fried Rice", price: 120 }
];

// Cart
let cart = [];

// Add Food to Cart
function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();

    console.log(food.name + " added to cart");

}

// Display Cart Items
function updateCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Add some delicious food!
            </p>
        `;

    }

    let itemCount = 0;

    cart.forEach(item => {

        itemCount += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="quantity-controls">

                    <button data-action="decrease"
                            data-id="${item.id}">−</button>

                    <span>${item.quantity}</span>

                    <button data-action="increase"
                            data-id="${item.id}">+</button>

                    <button class="remove-btn"
                            data-action="remove"
                            data-id="${item.id}">
                        Remove
                    </button>

                </div>

            </div>
        `;

    });

    document.getElementById("cartCount").textContent = itemCount;

    calculateBill();

}

// Change Quantity
function changeQuantity(id, amount) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }

}

// Remove Food Item
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

    console.log("Food item removed");

}

// Calculate Bill
function calculateBill() {

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

    });

    const discount = subtotal * 0.10;

    const taxableAmount = subtotal - discount;

    const gst = taxableAmount * 0.05;

    const total = taxableAmount + gst;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("total").textContent =
        "₹" + total.toFixed(2);

    console.log("Total Bill:", total);

}

// Search Food
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    filterFood();

});

// Category Filter
let selectedCategory = "All";

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelector(".category-btn.active")
            ?.classList.remove("active");

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        filterFood();

    });

});

// Filter Food Items
function filterFood() {

    const cards = document.querySelectorAll(".food-card");

    const searchText = searchInput.value.toLowerCase();

    let visibleCount = 0;

    cards.forEach(card => {

        const foodName =
            card.querySelector("h3").textContent.toLowerCase();

        const category = card.dataset.category;

        const matchesSearch = foodName.includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            selectedCategory === category;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    document.getElementById("noResults").hidden =
        visibleCount !== 0;

}

// Add Food Button Events
document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", function () {

        const id = Number(this.dataset.id);

        addToCart(id);

    });

});

// Cart Button Events
document.getElementById("cartItems")
    .addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) return;

        const id = Number(button.dataset.id);

        const action = button.dataset.action;

        if (action === "increase") {
            changeQuantity(id, 1);
        }

        else if (action === "decrease") {
            changeQuantity(id, -1);
        }

        else if (action === "remove") {
            removeItem(id);
        }

    });

// Clear Cart
document.getElementById("clearBtn")
    .addEventListener("click", function () {

        if (cart.length === 0) {

            alert("Your cart is already empty!");

            return;

        }

        const choice = confirm(
            "Are you sure you want to clear your cart?"
        );

        if (choice) {

            cart = [];

            updateCart();

            alert("Your cart has been cleared.");

        }

    });

// Checkout
document.getElementById("checkoutBtn")
    .addEventListener("click", function () {

        if (cart.length === 0) {

            alert("Please add food items before checkout!");

            return;

        }

        const customerName = prompt("Please enter your name:");

        if (customerName === null) {
            return;
        }

        if (customerName.trim() === "") {

            alert("Please enter a valid name!");

            return;

        }

        const finalAmount =
            document.getElementById("total").textContent;

        const choice = confirm(
            "Hello " + customerName +
            "! Your total bill is " + finalAmount +
            ". Do you want to confirm your order?"
        );

        if (choice) {

            console.log("Customer Name:", customerName);

            console.log("Ordered Items:", cart);

            console.log("Final Amount:", finalAmount);

            alert(
                "Thank you, " + customerName +
                "! Your order has been placed successfully."
            );

            cart = [];

            updateCart();

        } else {

            alert("Your order was not confirmed.");

        }

    });

// Initial Display
updateCart();
// Typewriter Animation

const typewriter = new Typewriter(
    '#typewriter',
    {
        loop: true,
        delay: 75,
        deleteSpeed: 40
    }
);

typewriter
    .typeString('Good Mood.')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Fresh Flavours.')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Happy Moments.')
    .pauseFor(1500)
    .deleteAll()
    .start();


particlesJS("particles-js", {
    particles: {
        number: {
            value: 60
        },
        color: {
            value: "#F47752"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 0.5
        },
        size: {
            value: 3
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.2,
            width: 1
        },
        move: {
            enable: true,
            speed: 2
        }
    },
    interactivity: {
        events: {
            onhover: {
                enable: true,
                mode: "repulse"
            },
            onclick: {
                enable: true,
                mode: "push"
            }
        }
    },
    retina_detect: true
});
// Vanilla Tilt Library

VanillaTilt.init(document.querySelectorAll(".food-card"), {
    max: 10,
    speed: 400,
    glare: true,
    "max-glare": 0.3
});
AOS.init();