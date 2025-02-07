document.addEventListener('DOMContentLoaded', () => {
    const countrySelect = document.getElementById('country');
    const regionSelect = document.getElementById('region');
    const citySelect = document.getElementById('city');

    const data = {
        countries: {
            USA: {
                states: {
                    California: ["Los Angeles", "San Francisco", "San Diego"],
                    Texas: ["Houston", "Austin", "Dallas"]
                }
            },
            Canada: {
                states: {
                    Ontario: ["Toronto", "Ottawa", "Mississauga"],
                    Quebec: ["Montreal", "Quebec City", "Laval"]
                }
            }
        }
    };
    

    const populateSelect = (selectElement, options) => {
        selectElement.innerHTML = '<option value="" selected disabled>Select</option>';
        options.forEach(option => {
            const opt = document.createElement('option');
            opt.value = option;
            opt.textContent = option;
            selectElement.appendChild(opt);
        });
    }

    // Populate countries
    populateSelect(countrySelect, Object.keys(data.countries));

    countrySelect.addEventListener('change', () => {
        const selectedCountry = countrySelect.value;
        const states = Object.keys(data.countries[selectedCountry].states);
        populateSelect(regionSelect, states);
        citySelect.innerHTML = '<option value="" selected disabled>City</option>'; // Reset cities
    });

    regionSelect.addEventListener('change', () => {
        const selectedCountry = countrySelect.value;
        const selectedState = regionSelect.value;
        const cities = data.countries[selectedCountry].states[selectedState];
        populateSelect(citySelect, cities);
    });

    document.querySelectorAll('.select img').forEach(img => {
        img.addEventListener('click', () => {
            const radio = img.previousElementSibling;
            if (radio) {
                radio.checked = true;
            }
        });
    });

    const checkoutModal = document.getElementById('checkout-modal'); 
    const checkoutForm = document.querySelector('.modal-content');
    const orderPlacedModal = document.getElementById('orderPlacedModal');
    const viewReceiptModal = document.getElementById('viewReceiptModal');
    const contactVendorModal = document.getElementById('contactVendorModal');
    const closeOrderPlaced = document.getElementById('closeOrderPlaced');
    const closeViewReceipt = document.getElementById('closeViewReceipt');
    const closeContactVendor = document.getElementById('closeContactVendor');
    const contactVendorBtn = document.getElementById('contactVendorBtn');
    const viewReceiptBtn = document.getElementById('viewReceiptBtn');
    const totalAmount = document.getElementById('total-price').textContent;
    const receiptAmount = document.getElementById('receiptTotalPrice');
    const cartCheckOutModal = document.getElementById('checkout-modal')
    const openCartBtn = document.getElementById("cart-trolley");
    const closeModalBtn = document.getElementById("close-modal");
    const continueShoppingBtn = document.getElementById("back");
    const continueShoppingBtn2 = document.querySelector(".continue-shopping");

    openCartBtn.addEventListener("click", () => {
        cartCheckOutModal.classList.add("open");
        document.body.style.overflow ='hidden';
    });
 
    // Close the cart modal when the close button is clicked
    closeModalBtn.addEventListener("click", () => {
        cartCheckOutModal.classList.remove("open");
        document.body.style.overflow ='auto';
    });
    continueShoppingBtn.addEventListener("click", () => {
        cartCheckOutModal.classList.remove("open");
        document.body.style.overflow ='auto';
    });
    // continueShoppingBtn2.addEventListener("click", (event) => {
    //     event.preventDefault();
    //     cartCheckOutModal.classList.remove("open");
    //     document.body.style.overflow ='auto';
    // });

    checkoutForm.addEventListener('submit', (event) => {
        // Prevent default form submission
        event.preventDefault();

        // Show the order placed modal
        orderPlacedModal.style.display = 'block'; // Assuming modal is initially hidden via CSS
        checkoutModal.style.display = 'none';
        receiptAmount.textContent = totalAmount;
        document.body.style.overflow ='auto';
    });
    closeOrderPlaced.addEventListener('click', () => {
        orderPlacedModal.style.display = 'none';
    })

    viewReceiptBtn.addEventListener('click', (event) => {
        event.preventDefault();
        viewReceiptModal.style.display = 'block';
        orderPlacedModal.style.display = 'none';
    })

    closeViewReceipt.addEventListener('click', () => {
        viewReceiptModal.style.display = 'none';
        orderPlacedModal.style.display = 'block';
    })

    contactVendorBtn.addEventListener('click', (event) => {
        event.preventDefault();
        contactVendorModal.style.display = 'block';
        orderPlacedModal.style.display = 'none';
    })
    closeContactVendor.addEventListener('click', () => {
        contactVendorModal.style.display = 'none';
        orderPlacedModal.style.display = 'block';
    })


});
