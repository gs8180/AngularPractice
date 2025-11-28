var Category = /** @class */ (function () {
    function Category() {
        this.categoryId = 111;
        this.categoryName = "new product ";
    }
    return Category;
}());
var Product = /** @class */ (function () {
    //Defult Constractor=> parameterless constroctor
    //Typescript does not support multiple constructor because of js is not support overriding
    function Product() {
        var _a;
        this.productId = 101;
        this.productName = "Mobile";
        this.productPrice = 1200;
        this.productStock = true;
        (_a = this.category) === null || _a === void 0 ? void 0 : _a.categoryId;
        this.category = new Category(); // if another calss defult constructor used in this class then create object of that class.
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
    Product.prototype.Dispaly = function () {
        var _a, _b, _c;
        console.log("ProductId: ".concat(this.productId, " and ProductStock: ").concat(this.productStock));
        console.log("ProductName:".concat(this.productName, " and ProductPrice: ").concat(this.productPrice));
        console.log("CategoryId: ".concat((_a = this.category) === null || _a === void 0 ? void 0 : _a.categoryId, "and CategoryName: ").concat((_b = this.category) === null || _b === void 0 ? void 0 : _b.categoryName));
        console.log("CategoryId: ".concat((_c = this.category) === null || _c === void 0 ? void 0 : _c.categoryId));
    };
    return Product;
}());
// let cat:Category=new Category();
// cat.categoryId=111;
// cat.categoryName='mobiles';
//    let Prod: Product = new Product(101,"Electronic",1500,true); //new Category()-->this also used in parameter or cat already used
// if another class object used in parameterized constructor then create object of that class and pass that object in parameter.
//     Prod.Dispaly();
var prod = new Product();
prod.Dispaly();
