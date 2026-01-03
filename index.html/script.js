// Menu data structure
let menuItems = [
    { id: 1, name: 'Idly', price: 30, image: 'https://t3.ftcdn.net/jpg/03/62/02/26/360_F_362022640_fZ6UM0JycJlFDdBiR1pYlNddKfdGvYwR.jpg' },
    { id: 3, name: 'Poori', price: 50, image: 'https://tse3.mm.bing.net/th/id/OIP.E3YndsE7ZTksGOcYbmnThgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 4, name: 'Coffee', price: 25, image: 'https://www.usatoday.com/web-stories/expert-tips-brewing-coffee-home/assets/1.jpeg' },
    { id: 5, name: 'Dosai', price: 45, image: 'https://static.vecteezy.com/system/resources/thumbnails/038/972/086/small_2x/ai-generated-paper-masala-dosa-is-a-south-indian-meal-served-with-sambhar-and-coconut-chutney-over-fresh-banana-leaf-selective-focus-photo.jpg' },
    { id: 6, name: 'Vadi', price: 35, image: 'https://th.bing.com/th/id/OIP.I2Hdp-mD0WoCebDe-0hcvQHaHd?w=178&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
    { id: 7, name: 'Pongal with Chutney', price: 55, image: 'https://cdn.cdnparenting.com/articles/2020/01/13154311/612200891-H-1024x700.jpg' }
];

let cart = [];
let salesData = [];

// Initialize the application
function init() {
    loadMenuFromStorage();
    loadCartFromStorage();
    loadSalesFromStorage();
    displayMenu();
    updateCart();
    showMenu();
}

// Load menu from localStorage
function loadMenuFromStorage() {
    const savedMenu = localStorage.getItem('restaurantMenu');
    if (savedMenu) {
        menuItems = JSON.parse(savedMenu);
    }
}

// Save menu to localStorage
function saveMenuToStorage() {
    localStorage.setItem('restaurantMenu', JSON.stringify(menuItems));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('restaurantCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
}

// Load sales from localStorage
function loadSalesFromStorage() {
    const savedSales = localStorage.getItem('restaurantSales');
    if (savedSales) {
        salesData = JSON.parse(savedSales);
    }
}

// Save sales to localStorage
function saveSalesToStorage() {
    localStorage.setItem('restaurantSales', JSON.stringify(salesData));
}

// Display menu items
function displayMenu() {
    const menuGrid = document.getElementById('menu-grid');
    menuGrid.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuItemDiv = document.createElement('div');
        menuItemDiv.className = 'menu-item';
        menuItemDiv.onclick = () => addToCart(item);
        
        menuItemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/300x200?text=${item.name}'">
            <h3>${item.name}</h3>
            <div class="price">₹${item.price.toFixed(2)}</div>
        `;
        
        menuGrid.appendChild(menuItemDiv);
    });
}

// Add item to cart
function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    updateCart();
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalEl = document.getElementById('total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Cart is empty</p>';
        totalEl.textContent = '₹0.00';
        return;
    }
    
    cartItems.innerHTML = '';
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-price">₹${itemTotal.toFixed(2)}</div>
        `;
        
        cartItems.appendChild(cartItemDiv);
    });
    
    totalEl.textContent = `₹${total.toFixed(2)}`;
}

// Update item quantity
function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            cart = cart.filter(cartItem => cartItem.id !== itemId);
        }
        
        saveCartToStorage();
        updateCart();
    }
}

// Clear cart
function clearCart() {
    if (cart.length === 0) {
        alert('Cart is already empty!');
        return;
    }
    
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        saveCartToStorage();
        updateCart();
    }
}

// Generate bill
function generateBill() {
    if (cart.length === 0) {
        alert('Cart is empty! Add items to generate a bill.');
        return;
    }
    
    const billContent = document.getElementById('bill-print');
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
    });
    
    const billHTML = `
        <div class="bill-content">
            <div class="bill-header">
                <h2>Restaurant Bill</h2>
                <p>Date: ${new Date().toLocaleDateString()}</p>
                <p>Time: ${new Date().toLocaleTimeString()}</p>
            </div>
            <div class="bill-items">
                ${cart.map(item => `
                    <div class="bill-item">
                        <span>${item.name} x ${item.quantity}</span>
                        <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="bill-total">
                <div class="bill-total-row bill-grand-total">
                    <span>Total:</span>
                    <span>₹${total.toFixed(2)}</span>
                </div>
            </div>
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ccc;">
                <p>Thank you for your visit!</p>
            </div>
        </div>
    `;
    
    billContent.innerHTML = billHTML;
}

// Print bill
function printBill() {
    if (cart.length === 0) {
        alert('Cart is empty! Add items to print a bill.');
        return;
    }
    
    generateBill();
    window.print();
}

// Show payment modal with QR code
function showPayment() {
    if (cart.length === 0) {
        alert('Cart is empty! Add items to proceed with payment.');
        return;
    }
    
    const modal = document.getElementById('payment-modal');
    const qrContainer = document.getElementById('qr-code-container');
    const paymentAmount = document.getElementById('payment-amount');
    
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
    });
    
    paymentAmount.textContent = `₹${total.toFixed(2)}`;
    
    // Generate QR code
    qrContainer.innerHTML = '';
    new QRCode(qrContainer, {
        text: `upi://pay?pa=restaurant@upi&pn=Restaurant&am=${total.toFixed(2)}&cu=INR`,
        width: 256,
        height: 256,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
    
    modal.style.display = 'block';
}

// Close payment modal
function closePayment() {
    document.getElementById('payment-modal').style.display = 'none';
}

// Complete payment
function completePayment() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
    });
    
    // Save to sales data
    const sale = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...cart],
        total: total
    };
    
    salesData.push(sale);
    saveSalesToStorage();
    
    alert('Payment completed successfully!');
    
    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCart();
    
    closePayment();
}

// Show menu section
function showMenu() {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById('menu-section').classList.add('active');
}

// Show manage menu modal
function showManageMenu() {
    const modal = document.getElementById('manage-menu-modal');
    displayManageMenuList();
    modal.style.display = 'block';
}

// Close manage menu modal
function closeManageMenu() {
    document.getElementById('manage-menu-modal').style.display = 'none';
    // Reset form
    document.getElementById('item-name').value = '';
    document.getElementById('item-price').value = '';
    document.getElementById('item-image').value = '';
}

// Display manage menu list
function displayManageMenuList() {
    const manageMenuList = document.getElementById('manage-menu-list');
    manageMenuList.innerHTML = '';
    
    menuItems.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'manage-menu-item';
        itemDiv.innerHTML = `
            <div class="manage-menu-item-info">
                <h4>${item.name}</h4>
                <p>Price: ₹${item.price.toFixed(2)}</p>
            </div>
            <div class="manage-menu-item-actions">
                <button class="btn-edit" onclick="editMenuItem(${item.id})">Edit</button>
                <button class="btn-delete" onclick="deleteMenuItem(${item.id})">Delete</button>
            </div>
        `;
        manageMenuList.appendChild(itemDiv);
    });
}

// Add menu item
function addMenuItem() {
    const name = document.getElementById('item-name').value.trim();
    const price = parseFloat(document.getElementById('item-price').value);
    const image = document.getElementById('item-image').value.trim();
    
    if (!name || !price || price <= 0) {
        alert('Please fill in all fields with valid values!');
        return;
    }
    
    const newItem = {
        id: Date.now(),
        name: name,
        price: price,
        image: image || 'https://via.placeholder.com/300x200?text=' + name
    };
    
    menuItems.push(newItem);
    saveMenuToStorage();
    displayMenu();
    displayManageMenuList();
    
    // Reset form
    document.getElementById('item-name').value = '';
    document.getElementById('item-price').value = '';
    document.getElementById('item-image').value = '';
    
    alert('Item added successfully!');
}

// Edit menu item
function editMenuItem(id) {
    const item = menuItems.find(menuItem => menuItem.id === id);
    if (!item) return;
    
    const newName = prompt('Enter new name:', item.name);
    if (newName === null) return;
    
    const newPrice = parseFloat(prompt('Enter new price:', item.price));
    if (isNaN(newPrice) || newPrice <= 0) {
        alert('Invalid price!');
        return;
    }
    
    const newImage = prompt('Enter new image URL (optional):', item.image);
    
    item.name = newName.trim();
    item.price = newPrice;
    if (newImage && newImage.trim()) {
        item.image = newImage.trim();
    }
    
    saveMenuToStorage();
    displayMenu();
    displayManageMenuList();
    updateCart();
    
    alert('Item updated successfully!');
}

// Delete menu item
function deleteMenuItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) {
        return;
    }
    
    menuItems = menuItems.filter(item => item.id !== id);
    cart = cart.filter(item => item.id !== id);
    
    saveMenuToStorage();
    saveCartToStorage();
    displayMenu();
    displayManageMenuList();
    updateCart();
    
    alert('Item deleted successfully!');
}

// Show sales report modal
function showSalesReport() {
    const modal = document.getElementById('sales-report-modal');
    const currentDate = new Date();
    const currentMonth = currentDate.getFullYear() + '-' + String(currentDate.getMonth() + 1).padStart(2, '0');
    document.getElementById('report-month').value = currentMonth;
    loadSalesReport();
    modal.style.display = 'block';
}

// Close sales report modal
function closeSalesReport() {
    document.getElementById('sales-report-modal').style.display = 'none';
}

// Load sales report
function loadSalesReport() {
    const month = document.getElementById('report-month').value;
    const reportContent = document.getElementById('sales-report-content');
    
    if (!month) {
        reportContent.innerHTML = '<p>Please select a month.</p>';
        return;
    }
    
    const [year, monthNum] = month.split('-');
    const filteredSales = salesData.filter(sale => {
        const saleDate = new Date(sale.date);
        return saleDate.getFullYear() == year && saleDate.getMonth() + 1 == monthNum;
    });
    
    if (filteredSales.length === 0) {
        reportContent.innerHTML = '<p>No sales data for the selected month.</p>';
        return;
    }
    
    let totalSales = 0;
    let totalOrders = filteredSales.length;
    let totalItems = 0;
    
    filteredSales.forEach(sale => {
        totalSales += sale.total;
        sale.items.forEach(item => {
            totalItems += item.quantity;
        });
    });
    
    const averageOrder = totalSales / totalOrders;
    
    let tableHTML = `
        <div class="report-summary">
            <div class="summary-card">
                <h3>Total Sales</h3>
                <p>₹${totalSales.toFixed(2)}</p>
            </div>
            <div class="summary-card">
                <h3>Total Orders</h3>
                <p>${totalOrders}</p>
            </div>
            <div class="summary-card">
                <h3>Total Items</h3>
                <p>${totalItems}</p>
            </div>
            <div class="summary-card">
                <h3>Average Order</h3>
                <p>₹${averageOrder.toFixed(2)}</p>
            </div>
        </div>
        <table class="report-table">
            <thead>
                <tr>
                    <th>Date & Time</th>
                    <th>Items</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    filteredSales.forEach(sale => {
        const saleDate = new Date(sale.date);
        const itemsList = sale.items.map(item => `${item.name} x${item.quantity}`).join(', ');
        
        tableHTML += `
            <tr>
                <td>${saleDate.toLocaleString()}</td>
                <td>${itemsList}</td>
                <td>₹${sale.total.toFixed(2)}</td>
            </tr>
        `;
    });
    
    tableHTML += `
            </tbody>
        </table>
    `;
    
    reportContent.innerHTML = tableHTML;
}

// Close modals when clicking outside
window.onclick = function(event) {
    const manageModal = document.getElementById('manage-menu-modal');
    const salesModal = document.getElementById('sales-report-modal');
    const paymentModal = document.getElementById('payment-modal');
    
    if (event.target == manageModal) {
        closeManageMenu();
    }
    if (event.target == salesModal) {
        closeSalesReport();
    }
    if (event.target == paymentModal) {
        closePayment();
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);

