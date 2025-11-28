var Product2 = /** @class */ (function () {
    function Product2() {
        this.productId = 111;
        this.productName = "Android";
        this.productStatus = true;
    }
    return Product2;
}());
var Category2 = /** @class */ (function () {
    function Category2() {
        this.categoryId = 212;
        this.categoryStatus = "good";
        this.product = new Product2();
    }
    Category2.prototype.display = function () {
        console.log("CategoryId: ".concat(this.categoryId, " and CategoryName: ").concat(this.categoryStatus));
        console.log("ProductId: ".concat(this.product.productId, "  ProductName:").concat(this.product.productName, " ProductStatus:").concat(this.product.productStatus));
    };
    return Category2;
}());
// Create a Category instance (it creates an inner Product) and display details
var category = new Category2();
category.display();
