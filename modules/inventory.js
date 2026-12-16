import fs from "node:fs/promises";
import path from "node:path";

const filePath = path.join(process.cwd(), "data", "products.json")

export  async function handleInventory() {
    try{
        const data=await fs.readFile(filePath, "utf-8")

        const products = JSON.parse(data)
        const len = products.length;
        const stock = products.reduce((acc, product) => {
            return acc + product.quantity
        }, 0)
        const value = products.reduce((acc, product) => {
            return acc + product.price * product.quantity;
        }, 0)
        const low=products.filter((product)=>
        {
            return product.quantity <=5
        }).length
        return {len, stock, value, low}

        
    }catch(err)
    {
        if(err.code==="ENOENT")
    {
        console.log("ERROR : Products file not found!");
    }else{
        console.log("Error:" , err.message);
    }
    return null
}

}
