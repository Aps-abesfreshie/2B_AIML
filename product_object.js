let product={
    ProductId:456208,
    ProductName:"CAR",
    Price:700000,
    Quantity:4
}

function calculate(){
    return (product.Price)*(product.Quantity)

}
function update(size){
    product.Quantity=size

}
function display(){
    console.log(`product ID:${product.ProductId}`)
    console.log(`Product Name:${product.ProductName}`)
    console.log(`Price:${product.Price}`)
    console.log(`Quantity:${product.Quantity}`)

}

display();


console.log(calculate())
update(4);
display();
console.log(calculate())

//Bank Mangement Method

