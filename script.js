let cardElement = document.querySelector(".cards");
let CountElement = document.querySelector(".addcount");
let searchElement = document.querySelector(".search");
let sortElement = document.querySelector(".sortSelect")

let cartCount = 0;

let products = [
    { id: 1, img: "https://thecanestory.com/uploads/category_img/image_141543506641960.jpg", name: "Ladu", price: 100 },
    { id: 2, img: "https://thecanestory.com/uploads/category_img/image_141607481478935.jpg", name: "Chikki", price: 250 },
    { id: 3, img: "https://thecanestory.com/uploads/category_img/image_60517430618759.jpg", name: "Candy", price: 200 },
    { id: 4, img: "https://thecanestory.com/uploads/category_img/image_37432924192419.jpg", name: "Biscut", price: 270 },
    { id: 5, img: "https://thecanestory.com/uploads/category_img/image_79527015103350.jpg", name: "Cube", price: 300 },
    { id: 6, img: "https://thecanestory.com/uploads/category_img/image_46122488314658.jpg", name: "Chunks", price: 250 },
    { id: 7, img: "https://thecanestory.com/uploads/category_img/image_49483179161189.jpg", name: "Tea Cube", price: 500 },
    { id: 8, img: "https://thecanestory.com/uploads/category_img/image_131911671015007.jpg", name: "Powder", price: 450 },
    { id: 9, img: "https://thecanestory.com/uploads/category_img/image_50750820301584.jpg", name: "Powder", price: 550 },
    { id: 10, img: "https://thecanestory.in/uploads/product_multiple_img/image_92956108149471.png", name: "Black Tea", price: 500 },
];


function productfunction(productsArray) {
    cardElement.innerHTML = "";
    productsArray.forEach((element) => {
        cardElement.innerHTML += `
    <div class="p-4 rounded-xl shadow-2xl flex flex-col justify-center items-center">
    <img class="border-2 h-100 w-100 rounded cursor-pointer hover:shadow-xl hover:scale-105" src="${element.img}" alt="">
    <p class=" text-3xl text-gray-800 px-40 pt-2">${element.name}</p>
    <p class="text-2xl px-40 font-bold text-gray-900  mt-1">${element.price}</p>
    <button class="add bg-red-300 hover:bg-red-400 transition px-4  py-1 rounded-xl cursor-pointer">Add To Card</button>
    </div>`
    });
    let CountElementE = document.querySelectorAll(".add")
    CountElementE.forEach(btn => {
        btn.addEventListener("click",() => {
             cartCount++;
             CountElement.textContent = `Add : ${cartCount}`;
        });
    });
}
productfunction(products);

searchElement.addEventListener("input", () => {
    let txtname = searchElement.value.toLowerCase();
    let find = products.filter(element =>
        element.name.toLowerCase().includes(txtname)
    )
    productfunction(find)
});

sortElement.addEventListener("change", (e) => {
    let sortlit = [...products];
    if (e.target.value === "low-high") {
        sortlit.sort((low, high) =>low.price - high.price);
    }
    else if (e.target.value === "high-low") {
        sortlit.sort((low, high) =>high.price - low.price);
    }
    productfunction(sortlit);
});
