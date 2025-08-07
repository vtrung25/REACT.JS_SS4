"use strict";
const listProduct = [
    {
        id: "1",
        name: "Iphone 14 Pro Max",
        price: 30000000,
        category: {
            id: "1",
            name: "Smartphone"
        },
        discount: 100
    },
    {
        id: "2",
        name: "Samsung Galaxy S23 Ultra",
        price: 35000000,
        category: {
            id: "1",
            name: "Smartphone"
        }
    },
    {
        id: "3",
        name: "Macbook Pro M2",
        price: 50000000,
        category: {
            id: "2",
            name: "Laptop"
        },
        discount: 5000
    }
];
function getFinalPricw(product) {
    if (product.discount) {
        return product.price - product.discount;
    }
    return product.price;
}
function printProductInfo(product) {
    const finalPrice = getFinalPricw(product);
    console.log(`Product ID: ${product.id}, Name: ${product.name}, Price: ${finalPrice}, Category: ${product.category.name}`);
}
listProduct.forEach(product => {
    printProductInfo(product);
    console.log(`
        `);
});
