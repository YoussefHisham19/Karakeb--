/*const filterBtns = document.querySelectorAll('button[data-filter]');
const products = document.querySelectorAll('#products > div');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');
    
    products.forEach(product => {
      if (filter === "All" || product.getAttribute("data-category") === filter) {
        product.classList.remove("hidden");
      } else {
        product.classList.add("hidden");
      }
    });
  });
});*/
const filterBtns = document.querySelectorAll('#filterBtns .btn');
const products = document.querySelectorAll('#products .product');

filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    // تمييز الزر
    filterBtns.forEach(b => b.classList.remove('active'));
    e.currentTarget.classList.add('active');

    // فلترة المنتجات
    const filter = btn.getAttribute('data-filter');
    products.forEach(product => {
      if (filter === "All" || product.getAttribute("data-category") === filter) {
        product.classList.remove("hidden");
      } else {
        product.classList.add("hidden");
      }
    });
  });
});