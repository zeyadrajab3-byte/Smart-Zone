// كود تحويل المستخدم لصفحة المنتج مع تخزين بيانات المنتج
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
        localStorage.setItem('productName', card.dataset.name);
        localStorage.setItem('productPrice', card.dataset.price);
        localStorage.setItem('productImage', card.dataset.image);

        window.location.href = "product.html";
    });
});
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {
    let value = searchInput.value.toLowerCase();

    document.querySelectorAll(".product-card").forEach(card => {
        let name = card.dataset.name.toLowerCase(); // استخدام data-name
        card.style.display = name.includes(value) ? "block" : "none";
    });
});
