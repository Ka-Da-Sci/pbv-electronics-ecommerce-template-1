// main.js

import { loadCartFromStorage, saveCartToStorage, initializeCart } from './assets/cart.js';

document.addEventListener("DOMContentLoaded", () => {
    const openCartBtn = document.getElementById("cart-trolley");
    const cartItemsCounter = document.getElementById("num-of-items");
    const cartCheckOutModal = document.getElementById("checkout-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const continueShoppingBtn = document.getElementById("back");
    const continueShoppingBtn2 = document.querySelector(".continue-shopping");
    const addToCartBtn = document.querySelectorAll(".add-to-cart");
    const cartContainer = document.getElementById("cart");
    const clearCartBtn = document.getElementById('empty-cart');
    const subtotalPriceElem = document.getElementById("subtotal-price");
    const deliveryFeeElem = document.getElementById("delivery-fee");
    const totalPriceElem = document.getElementById("total-price");
    const deliveryFee = parseFloat(deliveryFeeElem.textContent.replace('$', ''));

    const updateCartCounter = () => {
        const numberOfItems = cartContainer.children.length;
        cartItemsCounter.textContent = numberOfItems;
    };

    const updateCartPrices = () => {
        let subtotal = 0;
        const cartItems = cartContainer.querySelectorAll(".item");
        cartItems.forEach((item) => {
            const itemTotalPrice = parseFloat(item.querySelector(".item-total-price").textContent);
            subtotal += itemTotalPrice;
        });
        subtotalPriceElem.textContent = `$${subtotal.toFixed(2)}`;
        const total = subtotal + deliveryFee;
        totalPriceElem.textContent = `$${total.toFixed(2)}`;
    };

    const displayEmptyState = () => {
        const cartEmptyState = document.querySelector(".cart-empty-state");
        if(cartContainer.children.length == 0){
            cartEmptyState.style.display = 'flex';
        } else{
            cartEmptyState.style.display = 'none';
        }
    };

    initializeCart(
        cartContainer,
        updateCartCounter,
        updateCartPrices,
        displayEmptyState,
        openCartBtn,
        cartCheckOutModal,
        closeModalBtn,
        continueShoppingBtn,
        continueShoppingBtn2,
        clearCartBtn
    );

    addToCartBtn.forEach((button) => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();

            const item = button.closest(".item");
            const name = item.querySelector(".name").textContent;
            const price = parseFloat(item.querySelector(".price").textContent.replace('$', ''));
            const imageSrc = item.querySelector("img").src;
            const itemIncrementor = item.querySelector(".quantity-selector");

            const li = document.createElement("li");
            li.classList.add("item");

            li.innerHTML = `
                <img class="remove" id="remove" src="./assets/img/remove.png" alt="">
                <div class="item-image">
                    <img class="product-image" id="product-image" src="${imageSrc}" alt="">
                </div>
                <div class="product-name">
                    <h2 class="name">${name}</h2>
                    <p class="vendor">Nike Collections</p>
                </div>
                <div class="quantity-selector">
                    <button class="decrement">
                        <img src="./assets/img/minus.png" alt="">
                    </button>
                    <input type="number" id="quantity" value="1" min="1">
                    <button class="increment">
                        <img src="./assets/img/plus.png" alt="">
                    </button>
                </div>
                <div class="each-item-price">
                    <p>$<span class="item-total-price">${price.toFixed(2)}</span></p>
                </div>
            `;

            cartContainer.appendChild(li);

            const incrementCart = li.querySelector(".increment");
            const decrementCart = li.querySelector(".decrement");
            const quantityCart = li.querySelector("#quantity");
            const quantityItem = item.querySelector("#quantity");
            const incrementItem = item.querySelector(".increment");
            const decrementItem = item.querySelector(".decrement");
            const itemTotalPriceElem = li.querySelector(".item-total-price");

            const syncQuantity = () => {
                quantityItem.value = quantityCart.value;
                updateItemTotalPrice();
                updateCartPrices();
                saveCartToStorage(cartContainer);
            };

            const updateItemTotalPrice = () => {
                const itemTotalPrice = price * parseInt(quantityCart.value);
                itemTotalPriceElem.textContent = itemTotalPrice.toFixed(2);
            };

            incrementCart.addEventListener("click", (event) => {
                event.preventDefault();
                quantityCart.value = parseInt(quantityCart.value) + 1;
                syncQuantity();
            });

            decrementCart.addEventListener("click", (event) => {
                event.preventDefault();
                if (parseInt(quantityCart.value) > 1) {
                    quantityCart.value = parseInt(quantityCart.value) - 1;
                    syncQuantity();
                }
            });

            incrementItem.addEventListener("click", (event) => {
                event.preventDefault();
                quantityCart.value = parseInt(quantityCart.value) + 1;
                syncQuantity();
            });

            decrementItem.addEventListener("click", (event) => {
                event.preventDefault();
                if (parseInt(quantityCart.value) > 1) {
                    quantityCart.value = parseInt(quantityCart.value) - 1;
                    syncQuantity();
                }
            });

            quantityItem.addEventListener("input", () => {
                quantityCart.value = quantityItem.value;
                syncQuantity();
            });

            li.querySelector(".remove").addEventListener("click", () => {
                li.remove();
                updateCartCounter();
                updateCartPrices();
                displayEmptyState();
                saveCartToStorage(cartContainer);
                button.style.display = "block";
                itemIncrementor.style.display = "none";
                quantityItem.value = 1;
            });

            updateCartCounter();
            updateCartPrices();
            displayEmptyState();
            saveCartToStorage(cartContainer);
            button.style.display = "none";
            itemIncrementor.style.display = "flex";
            itemIncrementor.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
            });
        });
    });
});
