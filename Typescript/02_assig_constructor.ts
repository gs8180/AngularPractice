class Product2
{
    productId:number;
    productName:string;
    productStatus:boolean;
    
    constructor()
    {
        this.productId=111;
        this.productName="Android";
        this.productStatus=true;
    }
}

class Category2
{
    categoryId:number;
    categoryStatus:string;
    product:Product2


    constructor()
    {
        this.categoryId=212;
        this.categoryStatus="good";
        this.product = new Product2();
        
    }

    display()
    {
        console.log(`CategoryId: ${this.categoryId} and CategoryName: ${this.categoryStatus}`);
        console.log(`ProductId: ${this.product.productId}  ProductName:${this.product.productName} ProductStatus:${this.product.productStatus}`);
    }

    
}
// Create a Category instance (it creates an inner Product) and display details
let category = new Category2();
category.display();













































