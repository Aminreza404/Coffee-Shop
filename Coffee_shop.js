const cart = [];  // Defines a variable which we cannot change it

const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("modal-total");
const cartItems = document.getElementById("cart-items")

document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        const card = button.closest(".premium-card");

        const name = card.querySelector("h5").textContent.trim();
        const priceText = card.querySelector(".price").textContent;
        const price = Number(priceText.replace("$", "").trim());

        const existingProduct = cart.find(
            product => product.name === name
        );

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                image: card.querySelector("img").src,
                quantity: 1
            });
        }

        updateCartDisplay();

        console.log("Current cart:", cart);
    });
});

function updateCartDisplay() {
    let totalItems = 0;
    let totalPrice = 0;
    cartItems.innerHTML = "";
    if (cart.length === 0) { 
        cartItems.innerHTML = "<p class='empty-cart'>Your cart is empty!</p>"
    }

    cart.forEach(product => {
        totalItems += product.quantity;
        totalPrice += product.price * product.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <h5>${product.name}</h5>
                    <p>$${product.price.toFixed(2)}</p> 
                    <div class="quantity-controls"> 
                        <button class = "remove-item" data-name="${product.name}"> 
                            <i class="bi bi-trash3"></i> 
                        </button> 
                        <button class="decrease-quantity" data-name = "${product.name}">-</button> 
                        <span>${product.quantity}</span> 
                        <button class="increase-quantity" data-name = "${product.name}">+</button> 
                    </div>
                </div>
            </div>
        `;
    });

    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice.toFixed(2);
}


cartItems.addEventListener("click", (event) => {

    const button = event.target.closest("button");

    if (!button) return;

    const productName = button.dataset.name;

    const product = cart.find(
        item => item.name === productName
    );

    if (!product) return;

    if (button.classList.contains("increase-quantity")) {
        product.quantity++;
    }

    else if (button.classList.contains("decrease-quantity")) {
        product.quantity--;

        if (product.quantity === 0) {
            const index = cart.indexOf(product);
            cart.splice(index, 1);
        }
    }

    else if (button.classList.contains("remove-item")) {
        const index = cart.indexOf(product);
        cart.splice(index, 1);
    }

    updateCartDisplay();
});


const cartModal = document.getElementById("cart-modal"); 
const openCart = document.getElementById('open-cart'); 
const closeCart = document.getElementById('close-cart'); 

openCart.addEventListener("click", () => {
    cartModal.classList.add("active");
    document.body.style.overflow = 'hidden';
}); 

closeCart.addEventListener("click", () => {
    cartModal.classList.remove("active");
    document.body.style.overflow = "";
}); 

cartModal.addEventListener("click", (event) => {
    if (event.target === cartModal) {
        cartModal.classList.remove("active");
    }
});