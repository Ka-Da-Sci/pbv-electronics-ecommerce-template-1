document.addEventListener("DOMContentLoaded", () => {

    // Retrieve the content from localStorage
    const product = JSON.parse(localStorage.getItem("selectedShoeProduct"));
    console.log(product)

    if (product) {
            // Populate the HTML with the selected product details
            document.querySelector(".product-image.reverse").src = product.image;
            document.querySelector(".product-image").src = product.image;
            document.getElementById("product-name").innerText = product.name;
            document.getElementById("item-price").innerText = product.price;
    }
});