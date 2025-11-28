class Category{
    categoryId:number;
    categoryName:string;

    constructor()
    {
        this.categoryId=111;
        this.categoryName="new product ";
    }

}

class Product 
{
    productId: number;
    productName: string;
    productStock: boolean;
    productPrice: number;
    category?:Category;
    

//Defult Constractor=> parameterless constroctor
//Typescript does not support multiple constructor because of js is not support overriding
    constructor() {
        this.productId = 101;
        this.productName = "Mobile";
        this.productPrice = 1200;
        this.productStock = true;
        this.category?.categoryId;
        this.category=new Category();  // if another calss defult constructor used in this class then create object of that class.
    }

    //Parametrized constructor 

    // constructor(id:number,productName:string,price:number,stock:boolean ,category?:Category)  // if you not need any parameter and exicute code used optional parameter using (?)
    // {
    //     this.productId=id;
    //     this.productName=productName;
    //     this.productPrice=price;
    //     this.productStock=stock;
    //     this.category=category;

        
    // }
    Dispaly() {
        console.log(`ProductId: ${this.productId} and ProductStock: ${this.productStock}`);
        console.log(`ProductName:${this.productName} and ProductPrice: ${this.productPrice}`);
        console.log(`CategoryId: ${this.category?.categoryId}and CategoryName: ${this.category?.categoryName}`);
        console.log(`CategoryId: ${this.category?.categoryId}`);
        
    }

}

    // let cat:Category=new Category();
    // cat.categoryId=111;
    // cat.categoryName='mobiles';


//    let Prod: Product = new Product(101,"Electronic",1500,true); //new Category()-->this also used in parameter or cat already used
// if another class object used in parameterized constructor then create object of that class and pass that object in parameter.
//     Prod.Dispaly();

let prod: Product=new Product();
prod.Dispaly();