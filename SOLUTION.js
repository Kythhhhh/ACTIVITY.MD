// Full Name: Kyth Angelie S. Sauro
// Section: BSIT - 3C
// SOLUTION.js
// Glow & Bloom - Mini K-Beauty Store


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


const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const shippingMessage = document.getElementById("shipping-message");
const clearButton = document.getElementById("clear-cart");


// Display all products
function displayProducts() {

    productList.innerHTML = "";


    products.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.className = "product-card";


        productCard.innerHTML = `
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₱${product.price}</p>
            <p>Stock Available: ${product.quantity}</p>
            <button>Add to Cart</button>
        `;


        const button = productCard.querySelector("button");


        button.addEventListener("click", function() {

            addToCart(product);

        });


        productList.appendChild(productCard);

    });

}



// Add item to cart
function addToCart(product) {

    cart.push(product);

    displayCart();

}



// Show cart and total
function displayCart() {

    cartItems.innerHTML = "";

    let totalPrice = 0;


    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

        shippingMessage.textContent =
            "🚚 Free shipping for orders over ₱1000.";

    } else {


        for (let i = 0; i < cart.length; i++) {


            const cartItem = document.createElement("p");

            cartItem.className = "cart-item";


            cartItem.textContent =
                `${cart[i].name} - ₱${cart[i].price}`;


            cartItems.appendChild(cartItem);


            totalPrice += cart[i].price;

        }



        if (totalPrice >= 1000) {

            shippingMessage.textContent =
                "🎉 You qualify for free shipping!";

        } else {

            shippingMessage.textContent =
                "🚚 Add more items to get free shipping over ₱1000.";

        }

    }


    totalDisplay.textContent =
        `Total: ₱${totalPrice}`;

}



// Clear shopping cart
function clearCart() {

    cart = [];

    displayCart();

}



// Clear button event
clearButton.addEventListener("click", function() {

    clearCart();

});



// Run program
displayProducts();

displayCart();