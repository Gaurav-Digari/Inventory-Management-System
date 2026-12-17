import { readProducts } from "./inventory.js";



function displayTable(products) {
    console.log(
        "ID".padEnd(20),
        "Product".padEnd(30),
        "Price".padEnd(20),
        "Stock\n"
    );

    products.forEach((item) => {
        console.log(
            item.id.toString().padEnd(20),
            item.name.padEnd(30),
            item.price.toString().padEnd(20),
            item.quantity
        );
    });
}



export async function Display() {
    const products = await readProducts();

    console.log("ALL PRODUCTS\n");

    displayTable(products);
}


export async function LowStock() {
    const products = await readProducts();

    const low = products.filter((product) => {
        return product.quantity <= 5;
    });

    if (low.length > 0) {
        console.log("LOW STOCK PRODUCTS\n");

        displayTable(low);
    } else {
        console.log("ALL PRODUCT QUANTITY IS ABOVE 5");
    }
}


export async function inventoryValue() {
    const products = await readProducts();

    let Total = 0;
    let availableUnits = 0;

    products.forEach((product) => {
        Total += product.price * product.quantity;
        availableUnits += product.quantity;
    });

    console.log("TOTAL INVENTORY VALUE\n");
    console.log("Total products: ", products.length);
    console.log("Total available units: ", availableUnits);
    console.log("Total Inventory Value: ", Total);
}


export async function sortProduct() {
    const products = await readProducts();

    console.log("SORT PRODUCTS BY PRICE\n");

    const sort = products.sort((a, b) => {
        return a.price - b.price;
    });

    displayTable(sort);
}



export async function SearchProduct(rl) {
    const products = await readProducts();

    const input = (await rl.question("Enter product ID or name: ")).trim();

    if (input === "") {
        console.log("Please enter an ID or name!");
        return;
    }

    let result;

    if (!isNaN(input)) {
        result = products.filter((item) => {
            return item.id === Number(input);
        });
    } else {
        result = products.filter((item) => {
            return item.name.toLowerCase().includes(input.toLowerCase());
        });
    }

    if (result.length === 0) {
        console.log("Product Not Found!");
        return;
    }

    displayTable(result);
}