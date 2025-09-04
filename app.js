const items = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 49.99,
        image: "https://via.placeholder.com/100?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 79.99,
        image: "https://via.placeholder.com/100?text=Watch"
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        price: 29.99,
        image: "https://via.placeholder.com/100?text=Speaker"
    },
    {
        id: 4,
        name: "Fitness Tracker",
        price: 39.99,
        image: "https://via.placeholder.com/100?text=Tracker"
    }
];

const cart = [];

function renderItems() {
    const itemsDiv = document.getElementById('items');
    itemsDiv.innerHTML = items.map(item => `
        <div class="item">
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>$${item.price.toFixed(2)}</p>
            <button onclick="addToCart(${item.id})">Add to Cart</button>
        </div>
    `).join('');
}

function renderCart() {
    const cartUl = document.getElementById('cart');
    const totalP = document.getElementById('total');
    cartUl.innerHTML = cart.map(item => `<li>${item.name} - $${item.price.toFixed(2)}</li>`).join('');
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalP.textContent = `Total: $${total.toFixed(2)}`;
}

window.addToCart = function(id) {
    const item = items.find(i => i.id === id);
    if (item) cart.push(item);
    renderCart();
};

renderItems();
renderCart();
