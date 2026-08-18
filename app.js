// XD Athletics Printify Store Links

const mensStore = "https://xd-athletics.printify.me/category/mens-clothing";


const womensStore = "https://xd-athletics.printify.me/category/womens-clothing";

// MEN'S PRODUCTS

const mensProducts = document.querySelectorAll(".mens-products .product");

mensProducts.forEach(product => {

    const button = product.querySelector("button");
    const image = product.querySelector("img");

    if (button) {
        button.addEventListener("click", function () {
            window.location.href = mensStore;
        });
    }

    if (image) {
        image.style.cursor = "pointer";

        image.addEventListener("click", function () {
            window.location.href = mensStore;
        });
    }
});


// WOMEN'S PRODUCTS

const womensProducts = document.querySelectorAll(".womens-products .product");

womensProducts.forEach(product => {

    const button = product.querySelector("button");
    const image = product.querySelector("img");

    if (button) {
        button.addEventListener("click", function () {
            window.location.href = womensStore;
        });
    }

    if (image) {
        image.style.cursor = "pointer";

        image.addEventListener("click", function () {
            window.location.href = womensStore;
        });
    }
});
