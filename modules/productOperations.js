import { readProducts, saveProducts } from "./inventory.js";


export async function AddProduct(rl) {
    const products = await readProducts();

    console.log("ADD PRODUCT\n");

    const name = (await rl.question("Enter product name: ")).trim();
    const category = (await rl.question("Enter category: ")).trim();
    const price = Number(await rl.question("Enter price: "));
    const quantityInput = (await rl.question("Enter quantity: ")).trim();
    const quantity = Number(quantityInput);

    if (name === "" || category === "") {
        console.log("Name and category cannot be empty!");
        return;
    }

    if (!Number.isFinite(price) || price <= 0) {
        console.log("Invalid price!");
        return;
    }

    if (quantityInput === "" || !Number.isInteger(quantity) || quantity < 0) {
        console.log("Invalid quantity!");
        return;
    }

    const newData = {
        id: Math.max(100, ...products.map(product => product.id)) + 1,
        name: name,
        category: category,
        price: price,
        quantity: quantity
    };

    products.push(newData);

    await saveProducts(products);

    console.log("Product added successfully!");
}



export async function UpdateProduct(rl) {
    const products = await readProducts();

    const id = Number(await rl.question("Enter product ID: "));

    const product = products.find((item) => item.id === id);

    if (!product) {
        console.log("Product Not Found!");
        return;
    }

    console.log("Leave fields empty to retain existing values.\n");

    const name = (await rl.question(`Enter updated name (${product.name}): `)).trim();

    const category = (await rl.question(`Enter updated category (${product.category}): `)).trim();

    const price = (await rl.question(`Enter updated price (${product.price}): `)).trim();

    if (price !== "" && (!Number.isFinite(Number(price)) || Number(price) <= 0)) {
        console.log("Invalid price!");
        return;
    }

    product.name = name !== "" ? name : product.name;

    product.category = category !== "" ? category : product.category;

    product.price = price !== "" ? Number(price) : product.price;

    await saveProducts(products);

    console.log("Product updated successfully!");
}



export async function deleteProduct(rl) {
    let products = await readProducts();

    const id = Number(await rl.question("Enter product ID: "));

    const product = products.find((item) => item.id === id);

    if (!product) {
        console.log("Product Not Found!");
        return;
    }

    console.log("Product Name:", product.name);

    const confirm = (await rl.question("Confirm deletion (y/n): ")).trim().toLowerCase();

    if (confirm === "y") {
        products = products.filter((product) => {
            return product.id !== id;
        });

        await saveProducts(products);

        console.log("Product deleted successfully!");
    } else {
        console.log("Deletion cancelled!");
    }
}



export async function restock(rl) {
    const products = await readProducts();

    const id = Number(await rl.question("Enter product ID: "));

    const product = products.find((item) => item.id === id);

    if (!product) {
        console.log("Product Not Found!");
        return;
    }

    console.log("Available Stock:", product.quantity);

    const stock = Number(await rl.question("Enter restock quantity: "));

    if (!Number.isInteger(stock) || stock <= 0) {
        console.log("Invalid restock quantity!");
        return;
    }

    product.quantity += stock;

    await saveProducts(products);

    console.log("Product restocked successfully!");
    console.log("Updated Stock:", product.quantity);
}



export async function sellProduct(rl) {
    const products = await readProducts();

    const id = Number(await rl.question("Enter product ID: "));

    const product = products.find((item) => item.id === id);

    if (!product) {
        console.log("Product Not Found!");
        return;
    }

    console.log("Available Stock:", product.quantity);

    const sale = Number(await rl.question("Enter selling quantity: "));

    if (!Number.isInteger(sale) || sale <= 0) {
        console.log("Invalid selling quantity!");
        return;
    }

    if (sale > product.quantity) {
        console.log("Insufficient Stock!");
        return;
    }

    product.quantity -= sale;

    await saveProducts(products);

    console.log("Product sold successfully!");
    console.log("Remaining Stock:", product.quantity);
}