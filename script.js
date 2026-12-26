/* =====================================
   BITEBOX - CAMPUS CANTEEN
===================================== */

// GLOBAL VARIABLES

const canteenName = "BITEBOX Campus Canteen";
const gstRate = 0.05;
const discountRate = 0.10;

let cart = {};
let selectedCategory = "All";


// FOOD DATA

const foods = [
    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        category: "Meals",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
        description: "Delicious vegetable fried rice."
    },
    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        category: "Meals",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
        description: "Aromatic and flavourful biryani."
    },
    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600",
        description: "Crispy dosa with potato masala."
    },
    {
        id: 4,
        name: "Sandwich",
        price: 50,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
        description: "Fresh and tasty sandwich."
    },
    {
        id: 5,
        name: "Fresh Juice",
        price: 40,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
        description: "Refreshing fresh fruit juice."
    }
];


// COMMON HELPER FUNCTIONS

function show(id, message) {
    document.getElementById(id).textContent = message;
    console.log(message);
}

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 2000);
}


// MODULE 1: VARIABLES AND SCOPE

function showScope() {

    let functionFood = "Chicken Biryani";

    if (true) {
        let blockQuantity = 2;
        const blockPrice = 150;

        console.log("Block Quantity:", blockQuantity);
        console.log("Block Price:", blockPrice);
    }

    function displayLexicalScope() {
        let cartMessage = "Your food is ready!";

        function innerFunction() {
            return cartMessage;
        }

        return innerFunction();
    }

    const result =
        "GLOBAL SCOPE:\nCanteen Name: " + canteenName +

        "\n\nFUNCTION SCOPE:\nFood Item: " + functionFood +

        "\n\nBLOCK SCOPE:\nQuantity: 2\nPrice: ₹150" +

        "\n\nLEXICAL SCOPE:\n" + displayLexicalScope();

    show("scopeOut", result);
}

document.getElementById("scopeBtn")
    .addEventListener("click", showScope);


// MODULE 2: FUNCTIONS

// A. Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declBtn")
    .addEventListener("click", function () {

        let total = calculateTotal(100, 2);

        show(
            "funcOut",
            "FUNCTION DECLARATION\n" +
            "Price: ₹100\nQuantity: 2\nTotal: ₹" + total
        );
    });


// B. Function Expression
const calculateGST = function (amount) {
    return amount * gstRate;
};

document.getElementById("exprBtn")
    .addEventListener("click", function () {

        let gst = calculateGST(500);

        show(
            "funcOut",
            "FUNCTION EXPRESSION\n" +
            "Amount: ₹500\nGST (5%): ₹" + gst
        );
    });


// C. Arrow Function
const calculateDiscount = (amount) => {
    return amount * discountRate;
};

document.getElementById("arrowBtn")
    .addEventListener("click", function () {

        let discount = calculateDiscount(500);

        show(
            "funcOut",
            "ARROW FUNCTION\n" +
            "Amount: ₹500\nDiscount (10%): ₹" + discount
        );
    });


// D. Anonymous Function
document.getElementById("anonBtn")
    .addEventListener("click", function () {

        show(
            "funcOut",
            "ANONYMOUS FUNCTION\n" +
            "This function has no name.\n" +
            "It executes when the button is clicked."
        );
    });


// E. IIFE
document.getElementById("iifeBtn")
    .addEventListener("click", function () {

        (function () {
            show(
                "funcOut",
                "IIFE\n" +
                "Immediately Invoked Function Expression.\n" +
                "It executes immediately after it is defined."
            );
        })();

    });


// MODULE 3: EVENTS

// A. MOUSE EVENTS

const mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("click", function () {
    show("eventOut", "Click Event: Mouse clicked on the box.");
});

mouseBox.addEventListener("dblclick", function () {
    show("eventOut", "Double Click Event: Box double-clicked.");
});

mouseBox.addEventListener("mouseover", function () {
    mouseBox.classList.add("active");
    show("eventOut", "Mouseover Event: Pointer entered the box.");
});

mouseBox.addEventListener("mouseout", function () {
    mouseBox.classList.remove("active");
    show("eventOut", "Mouseout Event: Pointer left the box.");
});

mouseBox.addEventListener("mousedown", function () {
    show("eventOut", "Mousedown Event: Mouse button pressed.");
});

mouseBox.addEventListener("mouseup", function () {
    show("eventOut", "Mouseup Event: Mouse button released.");
});

mouseBox.addEventListener("mousemove", function (event) {
    show(
        "eventOut",
        "Mousemove Event\nX: " + event.offsetX +
        "\nY: " + event.offsetY
    );
});


// B. KEYBOARD EVENTS

const keyInput = document.getElementById("keyInput");

keyInput.addEventListener("keydown", function (event) {
    show("eventOut", "Keydown Event: " + event.key);
});

keyInput.addEventListener("keyup", function (event) {
    show("eventOut", "Keyup Event: " + event.key);
});


// C. FORM EVENTS

const nameField = document.getElementById("nameField");
const mealField = document.getElementById("mealField");

nameField.addEventListener("input", function () {
    show("eventOut", "Input Event: " + nameField.value);
});

nameField.addEventListener("focus", function () {
    show("eventOut", "Focus Event: Name field selected.");
});

nameField.addEventListener("blur", function () {
    show("eventOut", "Blur Event: Name field lost focus.");
});

mealField.addEventListener("change", function () {
    show("eventOut", "Change Event: " + mealField.value);
});

document.getElementById("demoForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        show(
            "eventOut",
            "Submit Event\nName: " + nameField.value +
            "\nMeal: " + mealField.value
        );
    });


// D. WINDOW AND DOCUMENT EVENTS

document.addEventListener("DOMContentLoaded", function () {
    show("windowOut", "DOMContentLoaded: HTML document is ready.");
});

window.addEventListener("load", function () {
    show("windowOut", "Load Event: Page resources have loaded.");
});

window.addEventListener("resize", function () {
    show(
        "windowOut",
        "Resize Event: Window width = " + window.innerWidth
    );
});

window.addEventListener("scroll", function () {

    const backTop = document.getElementById("backTop");

    if (window.scrollY > 300) {
        backTop.style.display = "block";
    } else {
        backTop.style.display = "none";
    }
});

document.getElementById("backTop")
    .addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


// MODULE 4: EVENT HANDLING AND TRIGGERS

// A. Inline Event
function inlineHandler() {
    show("triggerOut", "Inline Event: Button clicked using onclick in HTML.");
}


// B. DOM Event Property
document.getElementById("propBtn").onclick = function () {
    show("triggerOut", "DOM Event Property: onclick function executed.");
};


// C. addEventListener()
function listenerMessage() {
    show("triggerOut", "addEventListener(): Listener button clicked.");
}

const listenerTarget = document.getElementById("listenerTarget");

listenerTarget.addEventListener("click", listenerMessage);


// D. removeEventListener()
document.getElementById("removeBtn")
    .addEventListener("click", function () {

        listenerTarget.removeEventListener("click", listenerMessage);

        show(
            "triggerOut",
            "removeEventListener(): Click listener removed.\n" +
            "Click Listener Target to test it."
        );
    });


// E. Programmatically trigger an event
document.getElementById("triggerBtn")
    .addEventListener("click", function () {

        show(
            "triggerOut",
            "Trigger Event: Programmatically clicking Listener Target..."
        );

        listenerTarget.click();
    });


// F. click() - Automatically add food to cart
document.getElementById("autoBtn")
    .addEventListener("click", function () {

        const firstAddButton = document.querySelector(".add-btn");

        if (firstAddButton) {
            firstAddButton.click();

            show(
                "triggerOut",
                "click(): The first Add to Cart button was clicked automatically."
            );
        } else {
            show("triggerOut", "No food item is currently available.");
        }
    });


// G. Custom Event
const customButton = document.getElementById("customBtn");

document.addEventListener("canteenNotice", function (event) {

    show(
        "triggerOut",
        "Custom Event Received!\nMessage: " + event.detail.message
    );
});

customButton.addEventListener("click", function () {

    const customEvent = new CustomEvent("canteenNotice", {
        detail: {
            message: "A new canteen notification was generated."
        }
    });

    document.dispatchEvent(customEvent);
});


// MODULE 5: POPUP BOXES

// A. Alert Box
document.getElementById("alertBtn")
    .addEventListener("click", function () {

        alert("Welcome to BITEBOX Campus Canteen!");

        show("popupOut", "Alert Box: Message displayed successfully.");
    });


// B. Confirm Box
document.getElementById("confirmBtn")
    .addEventListener("click", function () {

        let result = confirm("Do you want to continue?");

        if (result) {
            show("popupOut", "Confirm Box: User selected OK.");
        } else {
            show("popupOut", "Confirm Box: User selected Cancel.");
        }
    });


// C. Prompt Box
document.getElementById("promptBtn")
    .addEventListener("click", function () {

        let customerName = prompt("Please enter your name:");

        if (customerName !== null && customerName.trim() !== "") {
            show("popupOut", "Welcome, " + customerName + "!");
        } else {
            show("popupOut", "No name was entered.");
        }
    });


// FOOD MENU

function displayFoods() {

    const foodList = document.getElementById("foodList");
    const searchValue = document.getElementById("search")
        .value.toLowerCase();

    foodList.textContent = "";

    const filteredFoods = foods.filter(function (food) {

        const matchesSearch =
            food.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredFoods.length === 0) {
        const message = document.createElement("p");
        message.className = "no-results";
        message.textContent = "No food items found.";
        foodList.appendChild(message);
        return;
    }

    filteredFoods.forEach(function (food) {

        const card = document.createElement("div");
        card.className = "food-card";

        const image = document.createElement("img");
        image.src = food.image;
        image.alt = food.name;
        image.loading = "lazy";

        image.onerror = function () {
            image.style.display = "none";
        };

        const info = document.createElement("div");
        info.className = "food-info";

        const title = document.createElement("h3");
        title.textContent = food.name;

        const description = document.createElement("p");
        description.textContent = food.description;

        const bottom = document.createElement("div");
        bottom.className = "food-bottom";

        const price = document.createElement("span");
        price.className = "food-price";
        price.textContent = "₹" + food.price;

        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = "+ Add";

        button.addEventListener("click", function () {
            addToCart(food.id);
        });

        bottom.appendChild(price);
        bottom.appendChild(button);

        info.appendChild(title);
        info.appendChild(description);
        info.appendChild(bottom);

        card.appendChild(image);
        card.appendChild(info);

        foodList.appendChild(card);
    });
}


// SEARCH EVENT
document.getElementById("search")
    .addEventListener("input", displayFoods);


// CATEGORY FILTER EVENTS
document.querySelectorAll(".filter-btn")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.category;

            document.querySelectorAll(".filter-btn")
                .forEach(function (item) {
                    item.classList.remove("active");
                });

            button.classList.add("active");

            displayFoods();
        });
    });


// SHOPPING CART

function addToCart(itemId) {

    if (cart[itemId]) {
        cart[itemId]++;
    } else {
        cart[itemId] = 1;
    }

    updateCart();

    const food = foods.find(function (item) {
        return item.id === itemId;
    });

    showToast(food.name + " added to cart!");

    // Custom event for cart updates
    const cartEvent = new CustomEvent("cartUpdated", {
        detail: {
            itemId: itemId,
            quantity: cart[itemId]
        }
    });

    document.dispatchEvent(cartEvent);
}


// Listen for cart updates
document.addEventListener("cartUpdated", function (event) {
    console.log(
        "Cart updated. Item ID:",
        event.detail.itemId,
        "Quantity:",
        event.detail.quantity
    );
});


// Change quantity
function changeQuantity(itemId, amount) {

    if (!cart[itemId]) {
        return;
    }

    cart[itemId] += amount;

    if (cart[itemId] <= 0) {
        delete cart[itemId];
    }

    updateCart();
}


// Remove item
function removeItem(itemId) {
    delete cart[itemId];
    updateCart();
}


// Function without parameters
function welcomeMessage() {
    console.log("Welcome to BITEBOX Campus Canteen!");
}


// Function without return value
function displayOrderMessage() {
    console.log("Order placed successfully!");
}


// UPDATE CART AND BILL

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.textContent = "";

    let itemCount = 0;
    let subtotal = 0;

    Object.keys(cart).forEach(function (id) {

        const food = foods.find(function (item) {
            return item.id === Number(id);
        });

        const quantity = cart[id];
        const itemTotal = food.price * quantity;

        itemCount += quantity;
        subtotal += itemTotal;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = food.name;

        const price = document.createElement("small");
        price.textContent =
            "₹" + food.price + " each | Subtotal: ₹" + itemTotal;

        details.appendChild(name);
        details.appendChild(price);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.addEventListener("click", function () {
            changeQuantity(food.id, -1);
        });

        // Quantity input demonstrates the change event
        const quantityInput = document.createElement("input");
        quantityInput.type = "number";
        quantityInput.min = "1";
        quantityInput.max = "99";
        quantityInput.value = quantity;
        quantityInput.style.width = "55px";
        quantityInput.style.margin = "0";
        quantityInput.setAttribute("aria-label", food.name + " quantity");

        quantityInput.addEventListener("change", function () {

            let newQuantity = Number(quantityInput.value);

            if (!Number.isInteger(newQuantity) || newQuantity < 1) {
                newQuantity = 1;
            }

            cart[food.id] = newQuantity;
            updateCart();
        });

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.addEventListener("click", function () {
            changeQuantity(food.id, 1);
        });

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.className = "remove-btn";
        remove.addEventListener("click", function () {
            removeItem(food.id);
        });

        controls.appendChild(minus);
        controls.appendChild(quantityInput);
        controls.appendChild(plus);
        controls.appendChild(remove);

        row.appendChild(details);
        row.appendChild(controls);

        cartItems.appendChild(row);
    });


    if (itemCount === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-cart";
        emptyMessage.textContent =
            "Your cart is empty. Add some delicious food!";

        cartItems.appendChild(emptyMessage);
    }


    // Bill calculations
    const discount = calculateDiscount(subtotal);
    const amountAfterDiscount = subtotal - discount;
    const gst = calculateGST(amountAfterDiscount);
    const grandTotal = amountAfterDiscount + gst;

    document.getElementById("cartCount").textContent =
        itemCount + (itemCount === 1 ? " item" : " items");

    document.getElementById("cartCountTop").textContent = itemCount;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "-₹" + discount.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("grandTotal").textContent =
        "₹" + grandTotal.toFixed(2);

    return grandTotal;
}


// PLACE ORDER

document.getElementById("orderBtn")
    .addEventListener("click", function () {

        if (Object.keys(cart).length === 0) {
            alert("Your cart is empty. Please add food items first.");
            return;
        }

        // Confirm popup
        const confirmed = confirm(
            "Do you want to place your order?"
        );

        if (!confirmed) {
            show("orderMsg", "Order cancelled.");
            return;
        }

        // Prompt popup
        const customerName = prompt("Please enter your name:");

        if (customerName === null || customerName.trim() === "") {
            show("orderMsg", "Order not placed. Please enter your name.");
            return;
        }

        const finalAmount = updateCart();

        show(
            "orderMsg",
            "Thank you, " + customerName.trim() +
            "! Your order total is ₹" + finalAmount.toFixed(2)
        );

        // Custom order event
        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                customer: customerName.trim(),
                total: finalAmount,
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);

        alert(
            "Order placed successfully!\nThank you, " +
            customerName.trim() + "!"
        );

        console.log("Order placed successfully.");

        displayOrderMessage();

        cart = {};
        updateCart();
    });


// Listen for order event
document.addEventListener("orderPlaced", function (event) {

    console.log("CUSTOM ORDER EVENT");
    console.log("Customer:", event.detail.customer);
    console.log("Total:", event.detail.total);
    console.log("Status:", event.detail.status);
});


// DARK AND LIGHT THEME

document.getElementById("themeBtn")
    .addEventListener("click", function () {

        document.body.classList.toggle("dark");

        const isDark = document.body.classList.contains("dark");

        this.textContent = isDark ? "☀" : "☾";

        localStorage.setItem("biteboxTheme", isDark ? "dark" : "light");
    });


// INITIALIZE APPLICATION USING IIFE

(function () {

    console.log("BITEBOX Application Initialized!");

    welcomeMessage();

    displayFoods();

    updateCart();

    const savedTheme = localStorage.getItem("biteboxTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        document.getElementById("themeBtn").textContent = "☀";
    }

})();