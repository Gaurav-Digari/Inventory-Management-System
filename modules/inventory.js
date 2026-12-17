import fs from "node:fs/promises";
import path from "node:path";

const filePath = path.join(
    import.meta.dirname,
    "..",
    "data",
    "products.json"
);



export async function readProducts() {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
}


export async function saveProducts(products) {
    await fs.writeFile(filePath, JSON.stringify(products, null, 2));
}


export async function handleInventory() {
    try {
        const products = await readProducts();

        const len = products.length;

        const stock = products.reduce((acc, product) => {
            return acc + product.quantity;
        }, 0);

        const value = products.reduce((acc, product) => {
            return acc + product.price * product.quantity;
        }, 0);

        const low = products.filter((product) => {
            return product.quantity <= 5;
        }).length;

        return { len, stock, value, low };

    } catch (err) {
        if (err.code === "ENOENT") {
            console.log("ERROR: Products file not found!");
        } else {
            console.log("Error:", err.message);
        }

        return null;
    }
}