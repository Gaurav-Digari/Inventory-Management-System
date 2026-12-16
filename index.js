import { handleInventory } from "./modules/inventory.js";
import readline from "node:readline/promises";
import { AddProduct, Display } from "./modules/product.js";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
while (true) {
    console.clear();
    const stats = await handleInventory();
    console.log("================================");
    console.log("INVENTORY MANAGEMENT");
    console.log("================================");
    if (stats) {
        console.log("Total Products".padEnd(25) + stats.len);
        console.log("Available Units".padEnd(25) + stats.stock);
        console.log("Inventory Value".padEnd(25) + stats.value);
        console.log("Low Stock Products".padEnd(25) + stats.low);
    }

    console.log("\nMAIN MENU");
    console.log("1.  Add Product");
    console.log("2.  Display All Products");
    console.log("3.  Search Product");
    console.log("4.  Update Product");
    console.log("5.  Delete Product");
    console.log("6.  Restock Product");
    console.log("7.  Sell Product");
    console.log("8.  Low Stock Products");
    console.log("9.  Total Inventory Value");
    console.log("10. Sort Products by Price");
    console.log("0.  Exit Application");
    console.log();
    const choice = await rl.question("Enter your choice: ");
    console.clear();
    switch (choice) {
        case "1":
            await AddProduct(rl)
            break;

        case "2":
            Display();
            break;

        case "3":
            console.log("Add Product Called");
            break;

        case "4":
            console.log("Add Product Called");
            break;

        case "5":
            console.log("Add Product Called");
            break;

        case "6":
            console.log("Add Product Called");
            break;

        case "7":
            console.log("Add Product Called");
            break;

        case "8":
            console.log("Add Product Called");
            break;

        case "9":
            console.log("Add Product Called");
            break;

        case "10":
            console.log("Add Product Called");
            break;

        case "0":
            console.log("Application Terminated successfully!");
            rl.close();
            process.exit(0)
        default:
            console.log("Please Enter A Valid Choice");
    }
    await rl.question("\nPress Enter to return to main menu...");

}

