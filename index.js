import { handleInventory } from "./modules/inventory.js";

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
