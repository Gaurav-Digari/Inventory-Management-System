
import fs from "node:fs/promises";
import path from "node:path";

const filePath = path.join(process.cwd(), "data", "products.json")
const data=await fs.readFile(filePath, "utf-8")
let products=JSON.parse(data)
export async function  AddProduct(rl)
{
    console.log("ADD PRODUCT");
    const name=await rl.question("Enter product name: ");
    const category=await rl.question("Enter category: ");
    const price=Number(await rl.question("Enter price: "));
    const quantity=Number(await rl.question("Enter quantity: "));

    let newData={
        id:100+products.length,
        name:name,
        category:category,
        price:price,
        quantity:quantity
    };
    products=[...products,newData]
    fs.writeFile(filePath,JSON.stringify(products, null, 2))
}

export function Display()
{
    products.forEach((item)=>
    {
        console.log(item);
    })
}