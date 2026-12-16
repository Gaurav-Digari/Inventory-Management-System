

export async function  AddProduct(rl)
{
    console.log("ADD PRODUCT");
    const name=await rl.question("Enter product name: ");
    const category=await rl.question("Enter category: ");
    const price=await rl.question("Enter price: ");
    const quantity=await rl.question("Enter quantity: ");    
}