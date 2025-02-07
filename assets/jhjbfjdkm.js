document.addEventListener("DOMContentLoaded", () => {
    // Get references to key elements
    const openCartBtn = document.getElementById("cart-trolley");
    const cartItemsCounter = document.getElementById("num-of-items");
    const cartCheckOutModal = document.getElementById("checkout-modal");
    const closeModalBtn = document.getElementById("close-modal");
    // const continueShoppingBtn = document.getElementById("back");
    const continueShoppingBtn2 = document.querySelector("empty-cart-continue-shopping");
    const addToCartBtn = document.querySelectorAll(".add-to-cart");
    const cartContainer = document.getElementById("cart");
    const clearCartBtn = document.getElementById('empty-cart');
    const subtotalPriceElem = document.getElementById("subtotal-price");
    const deliveryFeeElem = document.getElementById("delivery-fee");
    const totalPriceElem = document.getElementById("total-price");

    // Delivery fee
    const deliveryFee = parseFloat(deliveryFeeElem.textContent.replace('$', ''));

    // Open the cart modal when the cart button is clicked
    openCartBtn.addEventListener("click", () => {
        cartCheckOutModal.classList.add("open");
    });

    // Close the cart modal when the close button is clicked
    closeModalBtn.addEventListener("click", () => {
        cartCheckOutModal.classList.remove("open");
    });
    continueShoppingBtn2.addEventListener("click", () => {
        cartCheckOutModal.classList.remove("open");
        document.body.style.overflow = "auto";
        console.log("Done");
    });

    // continueShoppingBtn2.addEventListener("click", () => {
    //     cartCheckOutModal.classList.remove("open");
    // });

    // Add event listeners to all "Add to Cart" buttons
    addToCartBtn.forEach((button) => {
        button.addEventListener("click", (event) => {
            // Prevent default link behavior
            event.preventDefault();
            event.stopPropagation();

            // Get the product details from the clicked item
            const item = button.closest(".item");
            const name = item.querySelector(".name").textContent;
            const price = parseFloat(item.querySelector(".price").textContent.replace('$', ''));
            const imageSrc = item.querySelector("img").src;
            const itemIncrementor = item.querySelector(".quantity-selector");

            // Create a new list item for the cart
            const li = document.createElement("li");
            li.classList.add("item");

            // Set the inner HTML of the new list item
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

            // Append the new list item to the cart
            cartContainer.appendChild(li);

            // Get references to the increment and decrement buttons in the cart item and the actual item
            const incrementCart = li.querySelector(".increment");
            const decrementCart = li.querySelector(".decrement");
            const quantityCart = li.querySelector("#quantity");
            const quantityItem = item.querySelector("#quantity");
            const incrementItem = item.querySelector(".increment");
            const decrementItem = item.querySelector(".decrement");
            const itemTotalPriceElem = li.querySelector(".item-total-price");

            // Function to synchronize quantity between item and cart
            const syncQuantity = () => {
                quantityItem.value = quantityCart.value;
                updateItemTotalPrice();
                updateCartPrices();
            };

            // Function to update item total price based on quantity
            const updateItemTotalPrice = () => {
                const itemTotalPrice = price * parseInt(quantityCart.value);
                itemTotalPriceElem.textContent = itemTotalPrice.toFixed(2);
            };

            // Add event listeners for increment and decrement buttons in the cart item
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

            // Synchronize quantity when changed in the original item
            quantityItem.addEventListener("input", () => {
                quantityCart.value = quantityItem.value;
                syncQuantity();
            });

            // Add event listener for the remove button in the cart item
            li.querySelector(".remove").addEventListener("click", () => {
                li.remove();
                updateCartCounter();
                updateCartPrices();
                displayEmptyState();
                button.style.display = "block";
                itemIncrementor.style.display = "none";
                quantityItem.value = 1; // Reset the quantity in the original item
            });

            // Update cart counter and show/hide appropriate elements
            updateCartCounter();
            updateCartPrices();
            displayEmptyState();
            button.style.display = "none";
            itemIncrementor.style.display = "flex";
            itemIncrementor.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
            });
        });
    });

    clearCartBtn.addEventListener("click", () => {
        emptyCart();
    });

    // Function to empty cart
    const emptyCart = () => {
        while (cartContainer.firstChild) {
            cartContainer.removeChild(cartContainer.firstChild);
        }
        updateCartCounter();
        updateCartPrices();
        displayEmptyState();
    };

    // Function to update the cart items counter
    const updateCartCounter = () => {
        const numberOfItems = cartContainer.children.length;
        cartItemsCounter.textContent = numberOfItems;
    };

    // Function to update cart prices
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
    }
    displayEmptyState();
});