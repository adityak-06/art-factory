const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");
const result = document.getElementById("result");

searchInput.addEventListener("keyup", function () {

    const keyword = searchInput.value.toLowerCase();
    let found = false;

    productCards.forEach(card => {

        const productName = card.querySelector("h4").textContent.toLowerCase();

        if (productName.includes(keyword)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }

    });

    if (keyword === "") {
        result.textContent = "";
        productCards.forEach(card => card.style.display = "block");
        return;
    }

    result.textContent = found ? "Product found" : "Product not found";

});
