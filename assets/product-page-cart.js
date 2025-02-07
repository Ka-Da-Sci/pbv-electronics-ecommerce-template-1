document.addEventListener("DOMContentLoaded", () => {
  // Get references to key elements
  const openCartBtn = document.getElementById("cart-trolley");
  const cartItemsCounter = document.getElementById("num-of-items");
  const cartCheckOutModal = document.getElementById("checkout-modal");
  const closeModalBtn = document.getElementById("close-modal");
  // const continueShoppingBtn = document.getElementById("back");
  const continueShoppingBtn2 = document.querySelector(".empty-cart-continue-shopping");
  const addToCartBtn = document.querySelector(".add-to-cart");
  const cartContainer = document.getElementById("cart");
  const clearCartBtn = document.getElementById("empty-cart");
  const subtotalPriceElem = document.getElementById("subtotal-price");
  const deliveryFeeElem = document.getElementById("delivery-fee");
  const totalPriceElem = document.getElementById("total-price");
  const continueToCheckout = document.querySelector(".go-to-cart");
  const applyDiscountBtn = document.getElementById("apply-discount");

  // Delivery fe
  const deliveryFee = parseFloat(deliveryFeeElem.textContent.replace("$", ""));

  // Open the cart modal when the cart button is clicked
  openCartBtn.addEventListener("click", () => {
    loadCartState();
    cartCheckOutModal.classList.add("open");
  });
  if (continueToCheckout) {
    continueToCheckout.addEventListener("click", (event) => {
      event.preventDefault();
      loadCartState();
      cartCheckOutModal.classList.add("open");
    });
  }

  // Close the cart modal when the close button is clicked
  closeModalBtn.addEventListener("click", () => {
    cartCheckOutModal.classList.remove("open");
  });
  // continueShoppingBtn.addEventListener("click", () => {
  //   cartCheckOutModal.classList.remove("open");
  // });

  continueShoppingBtn2.addEventListener("click", () => {
    // event.preventDefault();
    cartCheckOutModal.classList.remove("open");
  });

  // Add event listeners to all "Add to Cart" buttons
  if (addToCartBtn) {
    addToCartBtn.onclick = (event) => {
      const currentCartItems = JSON.parse(localStorage.getItem("cartItems"));
      console.log(currentCartItems);

      // Prevent default link behavior
      event.preventDefault();
      event.stopPropagation();

      // Get the product details from the clicked item
      const name = document.querySelector(
        "#shop-product-title-txt"
      ).textContent;
      const price = parseFloat(
        document
          .querySelector("#shop-product-price-digit")
          .textContent.replace("$", "")
      );
      console.log(price);
      const imageSrc = document.querySelector("#shop-product-image").src;
      // const itemIncrementor = document.querySelector(".main-item .quantity-selector");

      cartItemsNames = [];
      cartItemsUrls = [];
      if (currentCartItems){
        currentCartItems.forEach((item) => {
          cartItemsNames.push(item.name);
          cartItemsUrls.push(item.imageSrc);
        });
      }

      if (cartItemsNames.includes(name) && cartItemsUrls.includes(imageSrc)) {
        alert("Item already in cart!\nNeed to modify your order?\nGo to cart!");
        return;
      }

      console.log(cartItemsUrls);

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
                        <p class="unit-price">${price.toFixed(2)}</p>
                        <p>$<span class="item-total-price">${price.toFixed(
                          2
                        )}</span></p>
                    </div>
                `;

      // Append the new list item to the cart
      cartContainer.appendChild(li);

      // Get references to the increment and decrement buttons in the cart item and the actual item
      const incrementCart = li.querySelector(".increment");
      const decrementCart = li.querySelector(".decrement");
      const quantityCart = li.querySelector("#quantity");
      const quantityItem = document.getElementById("digit");
      const incrementItem = document.querySelector("#minus");
      const decrementItem = document.querySelector("#plus");
      const itemTotalPriceElem = li.querySelector(".item-total-price");
      quantityCart.value = quantityItem.value;

      // Function to synchronize quantity between item and cart
      const syncQuantity = () => {
        quantityCart.value = quantityItem.textContent;
        updateItemTotalPrice();
        updateCartPrices();
        saveCartState();
      };

      // Function to update item total price based on quantity
      const updateItemTotalPrice = () => {
        const quantity = parseInt(quantityCart.value);
        const newTotalPrice = quantity * price;
        itemTotalPriceElem.textContent = newTotalPrice.toFixed(2);
        updateCartPrices(); // Update cart subtotal and total prices after changing item price
      };

      // Add event listeners for increment and decrement buttons in the cart item
      incrementCart.addEventListener("click", (event) => {
        event.preventDefault();
        quantityCart.value = parseInt(quantityCart.value) + 1;
        syncQuantity();
        saveCartState();
      });

      decrementCart.addEventListener("click", (event) => {
        event.preventDefault();
        if (parseInt(quantityCart.value) > 1) {
          quantityCart.value = parseInt(quantityCart.value) - 1;
          syncQuantity();
          saveCartState();
        }
      });

      incrementItem.addEventListener("click", (event) => {
        event.preventDefault();
        quantityCart.value = parseInt(quantityCart.value) + 1;
        syncQuantity();
        saveCartState();
      });

      decrementItem.addEventListener("click", (event) => {
        event.preventDefault();
        if (parseInt(quantityCart.value) > 1) {
          quantityCart.value = parseInt(quantityCart.value) - 1;
          syncQuantity();
          saveCartState();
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
        saveCartState();
        addToCartBtn.style.display = "block";
        quantityItem.value = 1; // Reset the quantity in the original item
      });

      // Update cart counter and show/hide appropriate elements
      updateCartCounter();
      updateCartPrices();
      displayEmptyState();
      saveCartState();
      addToCartBtn.style.display = "none";
    };
  }

  clearCartBtn.addEventListener("click", () => {
    emptyCart();
    localStorage.clear();
    addToCartBtn.style.display = "block";
  });

  // Function to empty cart
  const emptyCart = () => {
    // Remove all items from the cart container
    while (cartContainer.firstChild) {
      cartContainer.removeChild(cartContainer.firstChild);
    }

    // Update cart counter, prices, and empty state
    updateCartCounter();
    updateCartPrices();
    displayEmptyState();
    saveCartState();

    // Show "Add to Cart" buttons and hide item incrementors outside the cart container
    addToCartBtn.style.display = "block";
  };

  //save cart state
  //save cart state
  const saveCartState = () => {
    const cartItems = [];
    cartContainer.querySelectorAll(".item").forEach((item) => {
      const name = item.querySelector(".name").textContent;
      const price = parseFloat(item.querySelector(".unit-price").textContent);
      const imageSrc = item.querySelector(".product-image").src;
      const quantity = item.querySelector("#quantity").value;
      const totalPrice = item.querySelector(".item-total-price").textContent;
      cartItems.push({ name, price, imageSrc, quantity, totalPrice });
    });
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  };

  //function to load cart
  const loadCartState = () => {
    // Retrieve cartItems from localStorage
    const storedCartItems = localStorage.getItem("cartItems");

    // Check if there are any stored items
    if (storedCartItems) {
      // Parse JSON string to an array
      const cartItems = JSON.parse(storedCartItems);

      // Clear current cart items from the UI
      cartContainer.innerHTML = "";

      // Rebuild the cart UI based on stored data
      cartItems.forEach((cartitem) => {
        const li = document.createElement("li");
        li.classList.add("item");

        // Construct the HTML for each cart item
        li.innerHTML = `
                    <img class="remove" id="remove" src="./assets/img/remove.png" alt="">
                    <div class="item-image">
                        <img class="product-image" id="product-image" src="${
                          cartitem.imageSrc
                        }" alt="">
                    </div>
                    <div class="product-name">
                        <h2 class="name">${cartitem.name}</h2>
                        <p class="vendor">Nike Collections</p>
                    </div>
                    <div class="quantity-selector">
                        <button class="decrement">
                            <img src="./assets/img/minus.png" alt="">
                        </button>
                        <input type="number" id="quantity" value="${
                          cartitem.quantity
                        }" min="1">
                        <button class="increment">
                            <img src="./assets/img/plus.png" alt="">
                        </button>
                    </div>
                    <div class="each-item-price">
                    <p class="unit-price">${cartitem.price.toFixed(2)}</p>
                        <p>$<span class="item-total-price"></span></p>
                    </div>
                `;

        // Append the new list item to the cart
        cartContainer.appendChild(li);

        // Get references to the increment and decrement buttons in the cart item and the actual item
        const incrementCart = li.querySelector(".increment");
        const decrementCart = li.querySelector(".decrement");
        const quantityCart = li.querySelector("#quantity");
        const itemTotalPriceElem = li.querySelector(".item-total-price");
        // Function to update item total price based on quantity
        const updateItemTotalPrice = () => {
          const quantity = parseInt(quantityCart.value);
          const newTotalPrice = quantity * cartitem.price;
          itemTotalPriceElem.textContent = newTotalPrice.toFixed(2);
          saveCartState();
          updateCartPrices(); // Update cart subtotal and total prices after changing item price
        };

        // Add event listeners for increment and decrement buttons in the cart item
        incrementCart.addEventListener("click", (event) => {
          event.preventDefault();
          quantityCart.value = parseInt(quantityCart.value) + 1;
          updateItemTotalPrice();
        });

        // Add event listeners for input elements in the cart item
        quantityCart.addEventListener("change", (event) => {
          event.preventDefault();
          updateItemTotalPrice();
        });

        decrementCart.addEventListener("click", (event) => {
          event.preventDefault();
          if (parseInt(quantityCart.value) > 1) {
            quantityCart.value = parseInt(quantityCart.value) - 1;
            updateItemTotalPrice();
          }
        });

        // Ensure initial item total price is calculated correctly on page load
        updateItemTotalPrice();

        // Add event listener for the remove button in the cart item
        li.querySelector(".remove").addEventListener("click", () => {
          li.remove();
          updateCartCounter();
          updateCartPrices();
          displayEmptyState();
          saveCartState();
        });
      });

      // Ensure the cart counters and prices are updated after loading
      updateCartCounter();
      updateCartPrices();
      displayEmptyState();
      saveCartState();
    }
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
      const itemTotalPrice = parseFloat(
        item.querySelector(".item-total-price").textContent
      );
      subtotal += itemTotalPrice;
    });
    subtotalPriceElem.textContent = `$${subtotal.toFixed(2)}`;
    const total = subtotal + deliveryFee;
    totalPriceElem.textContent = `$${total.toFixed(2)}`;
  };

  const displayEmptyState = () => {
    const cartEmptyState = document.querySelector(".cart-empty-state");
    if (cartContainer.children.length == 0) {
      cartEmptyState.style.display = "flex";
    } else {
      cartEmptyState.style.display = "none";
    }
  };

  applyDiscountBtn.onclick = () => {
    // Fetch the entered discount code
    const discountCodeElem = document.querySelector(".coupon-code");
    const discountCode = discountCodeElem.value.trim();

    // Define valid discount codes and their corresponding discount amounts
    const discountCodes = {
      SAVE10: 10, // $10 off
      SAVE20: 20, // $20 off
      PERCENT10: "10%", // 10% off
    };

    // Fetch the current total price from the DOM
    let orderTotalElement = document.getElementById('subtotal-price');
    let totalPriceElement = document.getElementById("total-price");

    // Convert price strings to numbers
    let orderTotal = parseFloat(orderTotalElement.textContent.replace('$', ''));
    let totalPrice = parseFloat(totalPriceElement.textContent.replace("$", ""));

    // Validate and apply the discount
    if (discountCodes.hasOwnProperty(discountCode)) {
      let discountValue = discountCodes[discountCode];

      if (typeof discountValue === "string" && discountValue.endsWith("%")) {
        // Percentage discount
        let percent = parseFloat(discountValue.replace("%", "")) / 100;
        let discountAmount = totalPrice * percent;
        orderTotal -= discountAmount;
        totalPrice -= discountAmount;
      } else {
        // Fixed amount discount
        orderTotal -= discountValue;
        totalPrice -= discountValue;
      }

      // Update the DOM with the new prices
      orderTotalElement.textContent = `$${orderTotal.toFixed(2)}`;
      totalPriceElement.textContent = `$${totalPrice.toFixed(2)}`;

      alert("Discount applied successfully!");
      discountCodeElem.disabled = true;
      applyDiscountBtn.onclick = null;
    } else {
      alert("Invalid discount code");
    }
  };

  displayEmptyState();
  loadCartState();
});
