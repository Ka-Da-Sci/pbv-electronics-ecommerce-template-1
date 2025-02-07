document.querySelector(".mobile-toggle").addEventListener("click", function () {
    document.querySelector("nav").classList.toggle("active");
    document.querySelector(".icon-menu").classList.toggle("active");
    document.querySelector(".icon-close-menu").classList.toggle("active");
  });
  
  const navElementChildren = document.querySelectorAll("nav a");
  
  for (let num = 0; num < navElementChildren.length; num++) {
    navElementChildren[num].addEventListener("mouseup", function () {
      document.querySelector("nav").classList.toggle("active");
      document.querySelector(".icon-menu").classList.toggle("active");
      document.querySelector(".icon-close-menu").classList.toggle("active");
    });
  }
  
  document.addEventListener("click", function (event) {
    const mobileMenu = document.querySelector("nav");
    const innerMobileMenu = document.querySelector(".nav-ul");
    const mobileMenuToggle = document.querySelector(".mobile-toggle");
  
    if (
      !mobileMenu.contains(event.target) &&
      !innerMobileMenu.contains(event.target) &&
      mobileMenu.classList.contains("active") &&
      !mobileMenuToggle.contains(event.target)
    ) {
      mobileMenu.classList.remove("active");
      document.querySelector(".icon-menu").classList.toggle("active");
      document.querySelector(".icon-close-menu").classList.toggle("active");
    }
  });
  
  document.addEventListener("click", function (event) {
    var faq = document.querySelectorAll(".question");
    for (let num = 0; num < faq.length; num++) {
      if (faq[num].contains(event.target)) {
        var targetAns = document.querySelector("#answer" + num);
        var plusMinusSign = document.querySelector("#sign" + num);
        if (targetAns.classList.contains("ans-active")) {
          targetAns.classList.remove("ans-active");
          plusMinusSign.innerHTML = "+";
        } else {
          targetAns.classList.add("ans-active");
          plusMinusSign.innerHTML = "-";
          plusMinusSign.classList.add("bolder-sign");
        }
      }
    }
  });
  
  document.addEventListener("click", function (event) {
    var targetElements = document.getElementsByClassName("itemsize");
    if (event.target.classList.contains("itemsize")) {
      for (let idxNum = 0; idxNum < targetElements.length; idxNum++) {
        var targetElement = targetElements[idxNum];
        targetClass = targetElement.classList[0];
        var innerTargetElements = document.getElementsByClassName(targetClass);
        for (let i = 0; i < innerTargetElements.length; i++) {
          innerTargetElements[i].classList.remove("active");
        }
      }
  
      targetElement = event.target;
      targetClass = targetElement.classList[0];
      targetElements = document.getElementsByClassName(targetClass);
      for (let i = 0; i < targetElements.length; i++) {
        targetElements[i].classList.add("active");
      }
    }
  });
  
  var digitElement = document.getElementById("digit");
  document.getElementById("minus").addEventListener("click", function () {
    let currentValue = parseInt(digitElement.textContent);
    if (currentValue > 0) {
      digitElement.textContent = currentValue - 1;
    }
  
    priceAggregator();
  });
  
  document.getElementById("plus").addEventListener("click", function () {
    let currentValue = parseInt(digitElement.textContent);
    digitElement.textContent = currentValue + 1;
  
    priceAggregator();
  });
  
  function priceAggregator() {
    function isValidNumber(num) {
      return !isNaN(num);
    }
  
    const grossTotalCostText = document.getElementById("gross-total-cost");
    const netTotalCostText = document.getElementById("net-total-cost");
  
    const itemPricePerOne = parseFloat(
      document.getElementById("current-price").textContent
    );
    const itemNum = parseFloat(document.getElementById("digit").textContent);
    // const grossTotalCost = parseFloat(document.getElementById("gross-total-cost").textContent);
    // const netTotalCost = parseFloat(document.getElementById("net-total-cost").textContent);
  
    if (isValidNumber(deliveryFee)) {
      var deliveryFee = parseFloat(
        document.getElementById("delivery-fee").textContent
      );
    } else {
      var deliveryFee = 0;
    }
  
    grossTotalCostText.textContent = itemPricePerOne * itemNum;
    netTotalCostText.textContent = itemPricePerOne * itemNum - deliveryFee;
  }
  
  priceAggregator();
  
  const data = {
    paymentdata: [
      {
        name: "PayPal",
        icon: '<img src="./assets/images/co-paypal.svg" style="height: 25px; margin-right: 18px; vertical-align: middle;">',
      },
      {
        name: "Stripe",
        icon: '<img src="./assets/images/co-stripe.svg" style="height: 25px; margin-right: 18px; vertical-align: middle;">',
      },
      {
        name: "Paystack",
        icon: '<img src="./assets/images/co-paystack.svg" style="height: 25px; margin-right: 18px; vertical-align: middle;">',
      },
      {
        name: "Flutterwave",
        icon: '<img src="./assets/images/co-flutterwave.svg" style="height: 25px; margin-right: 18px; vertical-align: middle;">',
      },
      {
        name: "Razorpay",
        icon: '<img src="./assets/images/co-razorpay.svg" style="height: 25px; margin-right: 18px; vertical-align: middle;">',
      },
    ],
  
    countriesData: [
      {
        country: "USA",
        code: "+1",
        states: [
          {
            name: "California",
            cities: ["Los Angeles", "San Francisco", "San Diego"],
          },
          {
            name: "Texas",
            cities: ["Houston", "Dallas", "Austin"],
          },
        ],
      },
  
      {
        country: "Canada",
        code: "+1",
        states: [
          {
            name: "Ontario",
            cities: ["Toronto", "Ottawa", "Hamilton"],
          },
          {
            name: "Quebec",
            cities: ["Montreal", "Quebec City", "Laval"],
          },
        ],
      },
  
      {
        country: "UK",
        code: "+44",
        states: [
          {
            name: "England",
            cities: ["London", "Manchester", "Birmingham"],
          },
          {
            name: "Scotland",
            cities: ["Edinburgh", "Glasgow", "Aberdeen"],
          },
        ],
      },
    ],
  };
  
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("billing-info");
    const inputs = Array.from(form.querySelectorAll("input, textarea, select"));
  
    inputs.forEach((input) => {
      // Handle Enter key press
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          moveToNextInput(input, inputs);
          event.preventDefault(); // Prevent form submission on Enter
        }
      });
    });
  
    function moveToNextInput(currentInput, inputs) {
      const currentIndex = inputs.indexOf(currentInput);
      for (let i = currentIndex + 1; i < inputs.length; i++) {
        if (
          inputs[i].value === "" &&
          !inputs[i].disabled &&
          inputs[i].type !== "hidden"
        ) {
          inputs[i].focus();
          break;
        }
      }
    }
  
    const countrySelect = document.getElementById("country");
    const stateSelect = document.getElementById("region");
    const citySelect = document.getElementById("city");
    const phoneInput = document.getElementById("phone");
    // const paymentSelect = document.getElementById("payment-options");
    const placeOrderButton = document.getElementById("checkout-s-btn");
    const customSelect = document.getElementById("checkout-payment-methods");
    const selectSelected = customSelect.querySelector(".payment-options");
    const selectItems = customSelect.querySelector(".select-options");
    const paymentOptions = document.getElementById("payment-options");
    const validationMessage = document.getElementById("validationMessage");
  
    // Populate payment
    // selectItems.innerHTML = '<div ></div>';
    selectSelected.innerHTML = '<div class="disabled" >Payment Options</div>';
    
    data.paymentdata.forEach((method) => {
      const optionDiv = document.createElement("div");
      if (method.icon.startsWith("<img")) {
        optionDiv.innerHTML = `${method.icon} ${method.name}`;
      } else {
        optionDiv.innerHTML = `<span class="iconify" data-icon="${method.icon}" style="vertical-align: middle;"></span> ${method.name}`;
      }
      optionDiv.addEventListener("click", function () {
        selectSelected.innerHTML = this.innerHTML;
        selectItems.style.display = "none";
        validationMessage.textContent = "";
      });
      selectItems.appendChild(optionDiv);
    });
  
    selectSelected.addEventListener("click", function () {
      selectItems.style.display = "flex";
    });
  
    document.addEventListener("click", function (e) {
      if (!customSelect.contains(e.target)) {
        selectItems.style.display = "none";
      }
    });
  
    // Populate country select
    data.countriesData.forEach((country) => {
      const option = document.createElement("option");
      option.value = country.country;
      option.textContent = country.country;
      countrySelect.appendChild(option);
    });
  
    countrySelect.addEventListener("change", () => {
      const selectedCountry = data.countriesData.find(
        (c) => c.country === countrySelect.value
      );
  
      // Update phone code
      phoneInput.value = selectedCountry ? selectedCountry.code : "+";
  
      // // Populate payment
      // selectItems.innerHTML = '<div ></div>';
      // selectSelected.innerHTML = '<div class="disabled" >Payment Options</div>';
      // selectSelected.disabled = !selectedCountry;
  
      // if (selectedCountry) {
      // selectSelected.classList.add("active");
  
      // } else {
      //   selectSelected.classList.remove("active");
  
      //   selectSelected.addEventListener("click", function () {
      //     selectItems.style.display = "none";
      //   });
      // }
  
      // Populate states/regions
      stateSelect.innerHTML = '<option value="">Select State/Region</option>';
      citySelect.innerHTML = '<option value="">Select City</option>';
      stateSelect.disabled = !selectedCountry;
      citySelect.disabled = true;
  
      if (selectedCountry) {
        selectedCountry.states.forEach((state) => {
          const option = document.createElement("option");
          option.value = state.name;
          option.textContent = state.name;
          stateSelect.appendChild(option);
        });
      }
      validateForm();
    });
  
    stateSelect.addEventListener("change", () => {
      const selectedCountry = data.countriesData.find(
        (c) => c.country === countrySelect.value
      );
      const selectedState = selectedCountry
        ? selectedCountry.states.find((s) => s.name === stateSelect.value)
        : null;
  
      // Populate cities
      citySelect.innerHTML = '<option value="">Select City</option>';
      citySelect.disabled = !selectedState;
  
      if (selectedState) {
        selectedState.cities.forEach((city) => {
          const option = document.createElement("option");
          option.value = city;
          option.textContent = city;
          citySelect.appendChild(option);
        });
      }
      validateForm();
    });
  
    phoneInput.addEventListener("input", validateForm);
    // paymentOptions.addEventListener("change", validateForm);
    placeOrderButton.addEventListener("click", validateForm);
  });
  
  function validatePhoneInput(event) {
    const input = event.target;
    const validCharacters = /^[0-9+]*$/;
  
    if (!validCharacters.test(input.value)) {
      input.value = input.value.slice(0, -1);
    }
    validateForm();
  }
  
  function cladestineFun(elem) {
    input.addEventListener("mouseup", () => {
      if (elem.value === "") {
        return false;
      } else {
        return true;
      }
    });
  }
  
  const fNameInput = document.getElementById("fname");
  const lNameInput = document.getElementById("lname");
  const emailInput = document.getElementById("email");
  const countrySelect = document.getElementById("country");
  const addressText = document.getElementById("address");
  const stateSelect = document.getElementById("region");
  const citySelect = document.getElementById("city");
  const phoneInput = document.getElementById("phone");
  const placeOrderButton = document.getElementById("checkout-s-btn");
  const paymentOptions = document.getElementById("payment-options");
  const validationMessage = document.getElementById("validationMessage");
  const isPaymentOptionSelected = () => {
    if (
      !paymentOptions.innerHTML.includes("<div") &&
      paymentOptions.innerHTML != "Payment Options"
    ) {
      console.log(paymentOptions.textContent);
      return true;
    } else {
      return false;
    }
  };
  
  console.log(isPaymentOptionSelected());
  
  function detectKeyDown() {
    document.addEventListener("keydown", (event) => {
      console.log("alert");
      event.target.setCustomValidity("");
      event.target.reportValidity();
    });
  }
  
  function validateForm() {
    const isFormValid =
      fNameInput.value !== "" &&
      lNameInput.value !== "" &&
      emailInput.value !== "" &&
      emailInput.value.includes("@") &&
      emailInput.value.includes(".com") &&
      addressText.value !== "" &&
      countrySelect.value !== "" &&
      stateSelect.value !== "" &&
      citySelect.value !== "" &&
      phoneInput.value.match(/^[0-9+]+$/) &&
      phoneInput.value.includes("+") &&
      phoneInput.value.length > 3 &&
      isPaymentOptionSelected();
  
    // placeOrderButton.disabled = !isFormValid;
  
    return isFormValid;
  }
  
  // Get the checkout button
  const checkoutBtn = document.getElementById("checkout-s-btn");
  
  // Add event listener to the checkout button
  checkoutBtn.addEventListener("click", () => {
    console.log(isPaymentOptionSelected());
    const primeValidation = validateForm();
    if (primeValidation) {
      console.log("Overlay");
      // Get the overlay
      var overlay = document.getElementById("overlay");
  
      // Get the checkout window
      var checkoutBtnPopup = document.getElementById("checkout-btn-popup");
  
      // Function to show the checkout window
      function coShowPopup() {
        checkoutBtnPopup.classList.add("active");
        overlay.classList.add("active");
      }
  
      coShowPopup();
      document.addEventListener("click", function (event) {
        if (
          !checkoutBtn.contains(event.target) &&
          !checkoutBtnPopup.contains(event.target) &&
          checkoutBtnPopup.classList.contains("active") &&
          !contactVendorPopUp.classList.contains("active")
        ) {
          checkoutBtnPopup.classList.remove("active");
          overlay.classList.remove("active");
        }
      });
  
      // Get the Contact Vendor button
      var contactVendorBtn = document.getElementById("contact-vendor-btn");
  
      // Get the Contact Vendor Window
      var contactVendorPopUp = document.getElementById("vendor-cont-popup");
  
      // Function to show the Contact Vendor window
      function contShowPopup() {
        contactVendorPopUp.classList.add("active");
      }
  
      // Add event listener to the Contact Vendor button
      contactVendorBtn.addEventListener("click", () => {
        contShowPopup();
        document.addEventListener("click", function (event) {
          var closeContactVendorPopUp =
            document.getElementById("vendor-btn-close");
          if (
            closeContactVendorPopUp.contains(event.target) &&
            contactVendorPopUp.classList.contains("active")
          ) {
            contactVendorPopUp.classList.remove("active");
          }
        });
      });
  
      // Get the view receipt button
      var viewReceiptBtn = document.getElementById("view-receipt-btn");
  
      // Get the view receipt window
      var receiptPopUpWin = document.getElementById("receipt-btn-popup");
  
      // Function to show the view receipt window
      function receiptPopup() {
        receiptPopUpWin.classList.add("active");
        checkoutBtnPopup.classList.remove("active");
        overlay.classList.add("active");
      }
  
      // Add event listener to the view receipt button
      viewReceiptBtn.addEventListener("click", () => {
        if (!contactVendorPopUp.classList.contains("active")) {
          receiptPopup();
        }
        var closeReceipt = document.querySelector(".receipt-close-btn");
        closeReceipt.addEventListener("click", function () {
          if (receiptPopUpWin.classList.contains("active")) {
            receiptPopUpWin.classList.remove("active");
            overlay.classList.remove("active");
          }
        });
      });
    } else {
      // console.log(primeValidation);
  
      // function detectKeyDown(elem) {
      //   elem.addEventListener("keydown", () => {
      //     console.log('alert');
  
      //     elem.setCustomValidity("");
      //     elem.reportValidity();
      //   });
      // }
  
      if (!isPaymentOptionSelected()) {
        console.log("Not Selected");
        validationMessage.textContent =
          "Please select your preferred payment option.";
        paymentOptions.focus();
      } else {
        validationMessage.textContent = "";
      }
  
      if (
        phoneInput.value === "" ||
        !phoneInput.value.match(/^[0-9+]+$/) ||
        !phoneInput.value.includes("+") ||
        phoneInput.value.length <= 3
      ) {
        console.log(phoneInput.value.length);
        phoneInput.setCustomValidity(
          "Please fill in your phone number properly."
        );
        // isValid = false;
        phoneInput.reportValidity();
        detectKeyDown(phoneInput);
      }
  
      if (
        emailInput.value === "" ||
        !emailInput.value.includes("@") ||
        !emailInput.value.includes(".com")
      ) {
        emailInput.setCustomValidity(
          "Please fill enter your email address properly."
        );
        emailInput.reportValidity();
      }
  
      if (citySelect.value === "") {
        citySelect.setCustomValidity("Please select a country.");
        citySelect.reportValidity();
      }
  
      if (stateSelect.value === "") {
        stateSelect.setCustomValidity("Please select a state/region.");
        stateSelect.reportValidity();
      }
  
      if (addressText.value === "") {
        addressText.setCustomValidity("Please fill in your address.");
        addressText.reportValidity();
      }
  
      if (countrySelect.value === "") {
        countrySelect.setCustomValidity("Please select a city.");
        countrySelect.reportValidity();
      }
  
      if (lNameInput.value === "") {
        lNameInput.setCustomValidity("Please enter your last name.");
        lNameInput.reportValidity();
      }
  
      if (fNameInput.value === "") {
        fNameInput.setCustomValidity("Please enter your first name.");
        fNameInput.reportValidity();
      }
    }
  });
  


  const sections = document.querySelectorAll("section");
  const links = document.querySelectorAll("a");
  console.log(links);

  if (sections[1].id == "intro") {
    return;
    sections.forEach((section) => {
      const getSectionId = () => {
        // Fetch the id of the clicked section
        localStorage.setItem("clickedSectionId", section.id);
        console.log(section.id);
      };

      // Fetch the id of the clicked section
      localStorage.setItem("clickedSectionId", section.id);
      console.log(section.id);

      // section.addEventListener("mouseover", getSectionId);
      // section.addEventListener("touchstart", getSectionId);
    });

    links.forEach((link) => {
      const getProduct = () => {
        // if (link.contains(event.target)) {
        localStorage.setItem("targetProductId", link.id);

        console.log(link.id);
        const targetSectionId = localStorage.getItem("clickedSectionId");

        const targetProduct = prodData[targetSectionId].find(
          (p) => p["productId"] == link.id
        );
        localStorage.setItem("targetProduct", JSON.stringify(targetProduct));
        console.log(targetProduct);
        // }
      };

      localStorage.setItem("targetProductId", link.id);

      console.log(this.id);
      const targetSectionId = localStorage.getItem("clickedSectionId");
      if (prodData[targetSectionId]){
        const targetProduct = prodData[targetSectionId].find(
          (p) => p["productId"] == link.id
        );
        localStorage.setItem("targetProduct", JSON.stringify(targetProduct));
        console.log(targetProduct);
      }

      // link.addEventListener("mouseover", getProduct);
      // link.addEventListener("touchstart", getProduct);
    });

    // });
  } else {}



  {productImage: './assets/images/Amazon Alexa Speakers.png', productName: 'Amazon Alexa Speakers', productRating: {…}, productPrice: 100, description: 'Borem ipsum dolor sit amet, consectetur adipiscing…condimentum lobortis. Ut commodo efficitur neque.', …}
description
: 
"Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque."
productColorVariants
: 
(3) [{…}, {…}, {…}]
productId
: 
"productsSection-0"
productImage
: 
"./assets/images/Amazon Alexa Speakers.png"
productName
: 
"Amazon Alexa Speakers"
productPrice
: 
100
productRating
: 
{excellentRating: 4, poorRating: 1}
ratingStat
: 
"4.8 (300 Reviews)"
[[Prototype]]
: 
Object


// Load cart data from sessionStorage
function loadCartData() {
  const cartData = JSON.parse(sessionStorage.getItem('cartData')) || [];
  const totalPrice = sessionStorage.getItem('totalPrice') || 0;

  cartItemsList.innerHTML = '';
  cartData.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      cartItemsList.appendChild(li);
  });

  totalPriceElement.textContent = `Total Price: $${totalPrice}`;
}

// Example function to add items to cart
function addItemToCart(item, price) {
  let cartData = JSON.parse(sessionStorage.getItem('cartData')) || [];
  cartData.push(item);
  sessionStorage.setItem('cartData', JSON.stringify(cartData));

  let totalPrice = parseFloat(sessionStorage.getItem('totalPrice')) || 0;
  totalPrice += price;
  sessionStorage.setItem('totalPrice', totalPrice);
}

const obj = { a: 1, b: 2, c: 3 };

Object.values(obj).forEach(value => {
    console.log(value);
});
