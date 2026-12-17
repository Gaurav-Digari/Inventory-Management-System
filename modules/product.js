
import fs from "node:fs/promises";
import path from "node:path";

const filePath = path.join(process.cwd(), "data", "products.json")
const data = await fs.readFile(filePath, "utf-8")
let products = JSON.parse(data)


export async function AddProduct(rl) {
    console.log("ADD PRODUCT");
    const name = await rl.question("Enter product name: ");
    const category = await rl.question("Enter category: ");
    const price = Number(await rl.question("Enter price: "));
    const quantity = Number(await rl.question("Enter quantity: "));

    let newData = {
        id: Math.max(100, ...products.map(product => product.id)) + 1,
        name: name,
        category: category,
        price: price,
        quantity: quantity
    };
    products = [...products, newData]
    await fs.writeFile(filePath, JSON.stringify(products, null, 2))
    console.log("Product added successfully!");
}

export function Display() {
    console.log("ID".padEnd(20), "Product".padEnd(30), "Price".padEnd(20), "Stock\n");
    products.forEach((item) => {

        console.log(item.id.toString().padEnd(20), item.name.padEnd(30), item.price.toString().padEnd(20), item.quantity);
    })
}

export function LowStock() {
    const low = products.filter((product) => {
        return product.quantity <= 5
    })
    if (low.length > 0) {
        console.log("LOW STOCK PRODUCTS \n");
        console.log("ID".padEnd(20), "Product".padEnd(30), "Price".padEnd(20), "Stock\n");
        low.forEach((item) => {

            console.log(item.id.toString().padEnd(20), item.name.padEnd(30), item.price.toString().padEnd(20), item.quantity);
        })

    } else {
        console.log("ALL PRODUCT QUANTITY IS ABOVE 5");
    }
}


export function inventoryValue() {
    let Total = 0
    let availableUnits = 0

    products.forEach((product) => {
        Total = Total + product.price * product.quantity;
        availableUnits = availableUnits + product.quantity
    })

    console.log("TOTAL INVENTORY VALUE\n");
    console.log("Total products: ", products.length);
    console.log("Total available units: ", availableUnits);
    console.log("Total Inventory Value: ", Total);

}

export function sortProduct() {
    console.log("SORT PRODUCTS BY PRICE");

    const sort = products.sort((a, b) => {
        return a.price - b.price
    })

    console.log("ID".padEnd(20), "Product".padEnd(30), "Price".padEnd(20), "Stock\n");
    sort.forEach((item) => {

        console.log(item.id.toString().padEnd(20), item.name.padEnd(30), item.price.toString().padEnd(20), item.quantity);
    })
}

export async function restock(rl) {
    const id = Number(await rl.question("Enter product ID: "));
    const stock = Number(await rl.question("Enter restock quantity: "));
    const product = products.find((product) => product.id === id);

    if (product) {
        product.quantity += stock
    }

    products.forEach((item) => {
        if (item.id === id) {
            item.quantity = product.quantity
        }
    })

    await fs.writeFile(filePath, JSON.stringify(products, null, 2))
}

export async function deleteProduct(rl) {
    const id = Number(await rl.question("Enter product ID: "));
    const confirm = (await rl.question("Confirm deletion (y/n): ")).toLowerCase();

    if (confirm == 'y') {
        products = products.filter((product) => {
            return product.id != id
        })
        console.log(products);
        await fs.writeFile(filePath, JSON.stringify(products, null, 2))
    } else {
        return
    }
}

export async function UpdateProduct(rl) {
    const id = Number(await rl.question("Enter product ID: "));

    const product = products.find((item) => item.id === id);

    if (product) {
        console.log("Leave fields empty to retain existing values.\n");

        const name = await rl.question(`Enter updated name (${product.name}): `);
        const category = await rl.question(`Enter updated category (${product.category}): `);
        const price = await rl.question(`Enter updated price (${product.price}): `);

        product.name = name.trim() !== "" ? name.trim() : product.name;
        product.category = category.trim() !== "" ? category.trim() : product.category;
        product.price = price.trim() !== "" ? Number(price) : product.price;

        await fs.writeFile(filePath, JSON.stringify(products, null, 2));

        console.log("Product updated successfully!");
    } else {
        console.log("Product Not Found");
    }
}

export async function SearchProduct(rl) {
    const input = (await rl.question("Enter product ID or name: ")).trim();

    if (input === "") {
        console.log("Please enter an ID or name!");
        return;
    }

    let result;

    if (!isNaN(input)) {
        result = products.filter((item) => item.id === Number(input));
    } else {
        result = products.filter((item) =>
            item.name.toLowerCase().includes(input.toLowerCase())
        );
    }

    if (result.length === 0) {
        console.log("Product Not Found!");
        return;
    }

    console.log(
        "ID".padEnd(20),
        "Product".padEnd(30),
        "Price".padEnd(20),
        "Stock\n"
    );

    result.forEach((item) => {
        console.log(
            item.id.toString().padEnd(20),
            item.name.padEnd(30),
            item.price.toString().padEnd(20),
            item.quantity
        );
    });
}

export async function sellProduct(rl) {
    const id = Number(await rl.question("Enter product ID: "));
    const sale = Number(await rl.question("Enter selling quantity: "));
    const product = products.find((product) => product.id === id);

    if (product) {
        product.quantity -= sale
    }

    products.forEach((item) => {
        if (item.id === id) {
            item.quantity = product.quantity
        }
    })

    await fs.writeFile(filePath, JSON.stringify(products, null, 2))
}
