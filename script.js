// Full Name: Kyth Angelie S. Sauro
// Section: BSI - 3C
// Glow & Bloom - Mini K-Beauty Store


// Product Data
const products = [
    {
        name: "Lip Tint",
        price: 299,
        category: "Makeup",
        quantity: 10
    },
    {
        name: "Cleanser",
        price: 399,
        category: "Skincare",
        quantity: 15
    },
    {
        name: "Moisturizer",
        price: 499,
        category: "Skincare",
        quantity: 8
    },
    {
        name: "Sunscreen",
        price: 550,
        category: "Skincare",
        quantity: 12
    },
    {
        name: "Face Mask",
        price: 99,
        category: "Skincare",
        quantity: 20
    },
    {
        name: "Cushion Foundation",
        price: 899,
        category: "Makeup",
        quantity: 5
    }
];


let cart = [];


// Get HTML elements
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const shippingMessage = document.getElementById("shipping-message");
const clearButton = document.getElementById("clear-cart");


// Function 1: Display Products
function displayProducts() {

    productList.innerHTML = "";


    products.forEach(product => {

        const productCard = document.createElement("div");

        productCard.className = "product-card";


        productCard.innerHTML = `
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₱${product.price}</p>
            <p>Available Stock: ${product.quantity}</p>
            <button>Add to Cart</button>
        `;


        const addButton = productCard.querySelector("button");


        addButton.addEventListener("click", function() {

            addToCart(product);

        });


        productList.appendChild(productCard);

    });

}



// Function 2: Add Product to Cart
function addToCart(product) {

    cart.push(product);

    displayCart();

}



// Function 3: Display Cart
function displayCart() {

    cartItems.innerHTML = "";

    let totalPrice = 0;


    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

        shippingMessage.textContent =
            "🚚 Free shipping for orders over ₱1000.";

    } 
    else {


        // For loop requirement
        for (let i = 0; i < cart.length; i++) {


            const item = document.createElement("p");

            item.className = "cart-item";


            item.textContent =
                `${cart[i].name} - ₱${cart[i].price}`;


            cartItems.appendChild(item);


            totalPrice += cart[i].price;

        }



        // Stretch Goal: Free Shipping
        if (totalPrice >= 1000) {

            shippingMessage.textContent =
                "🎉 Congratulations! You qualify for free shipping!";

        } 
        else {

            shippingMessage.textContent =
                "🚚 Spend ₱1000 to get free shipping.";

        }

    }



    totalDisplay.textContent =
        `Total: ₱${totalPrice}`;

}



// Function 4: Clear Cart
function clearCart() {

    cart = [];

    displayCart();

}



// Clear cart button event
clearButton.addEventListener("click", function() {

    clearCart();

});



// Start Store
displayProducts();

displayCart();