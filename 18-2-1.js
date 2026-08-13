let products = [
    { id: 1, name: "Milk", count: 100 },
    { id: 2, name: "Orange", count: 200 },
    { id: 3, name: "Butter", count: 300 }
];


products.push({
    id: 4,
    name: "Cheese",
    count: 50
});

console.log("Sau khi thêm:");
console.log(products);

let index = products.findIndex(product => product.id === 2);

if (index !== -1) {
    products.splice(index, 1);
}

console.log("Sau khi xóa id = 2:");
console.log(products);

let product = products.find(product => product.id === 3);

if (product) {
    product.count = 0;
}

console.log("Sau khi cập nhật id = 3:");
console.log(products);

let keyword = "Butter";

let result = products.find(product => product.name === keyword);

if (result) {
    console.log("Thông tin sản phẩm:");
    console.log(result);
} else {
    console.log("Không có dữ liệu bạn tìm kiếm");
}