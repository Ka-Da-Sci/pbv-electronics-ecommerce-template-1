document.addEventListener("DOMContentLoaded", () => {
    // const assignID = () => {
    //     const items = document.querySelectorAll("a.item");

    //     items.forEach((item, index) => {
    //         item.id = `item-${index + 1}`; // Assign ID as 'item-1', 'item-2', etc.
    //     });
    // };
    // assignID();

    // Select all product items
    const productItems = document.querySelectorAll("a.item");

    // Iterate over each product item
    productItems.forEach((item) => {
        item.addEventListener("click", (event) => {
            event.preventDefault();
            // Extract the name, price, and image source if they exist
            const identifier = item.getAttribute("id"); // Get id attribute of current item
            const nameElement = item.querySelector(".name");
            const priceElement = item.querySelector(".price");
            const imageElement = item.querySelector("img:nth-child(1)");

            const name = nameElement ? nameElement.textContent.trim() : "N/A";
            const price = priceElement ? priceElement.textContent.trim() : "N/A";
            const imageSrc = imageElement ? imageElement.src : "";

            // Create a product object
            const product = {
                id: identifier, // Add an id for easy reference
                name: name,
                price: price,
                image: imageSrc,
            };

            // Store the product object in localStorage
            localStorage.setItem("selectedShoeProduct", JSON.stringify(product));
            console.log(product);
            // Navigate to buy.html after a short delay
            setTimeout(() => {
                window.location.href = "buy.html";
            }, 400); // Adjust the delay if necessary
        });
    });
});