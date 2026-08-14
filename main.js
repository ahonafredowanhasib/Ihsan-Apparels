/**
 * IHSAN APPARELS — INTERACTIVE ENGINE
 */
document.addEventListener('DOMContentLoaded', () => {

  // 1. Dynamic Catalog Data
  const products = [
    { id: 1, name: "Noor Silk Shirt", category: "Shirt", price: 6800 },
    { id: 2, name: "Sultan Handloom Panjabi", category: "panjabi", price: 4200 },
    { id: 3, name: "Medina Chiffon Pant", category: "Pant", price: 1250 },
    { id: 4, name: "Royal Zari Premium Perfume Oil", category: "Premium Perfume Oil", price: 8500 },
    { id: 5, name: "Zahra Open Shirt", category: "Shirt", price: 7400 },
    { id: 6, name: "Executive Cotton Panjabi", category: "panjabi", price: 3800 },
    { id: 7, name: "Satin Silk Pant Set", category: "Pant", price: 2100 },
    { id: 8, name: "Velvet Evening Premium Perfume Oil", category: "Premium Perfume Oil", price: 11200 }
  ];

  // Bangladesh 64 Districts List
  const districts = [
    "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola", "Bogra", "Brahmanbaria", "Chandpur", 
    "Chattogram", "Chuadanga", "Cox's Bazar", "Cumilla", "Dhamrai", "Dhaka", "Dinajpur", "Faridpur", 
    "Feni", "Gaibandha", "Gazipur", "Gopalganj", "Habiganj", "Jamalpur", "Jashore", "Jhalokathi", 
    "Jhenaidah", "Joypurhat", "Khagrachhari", "Khulna", "Kishoreganj", "Kurigram", "Kushtia", "Lakshmipur", 
    "Lalmonirhat", "Madaripur", "Magura", "Manikganj", "Meherpur", "Moulvibazar", "Munshiganj", "Mymensingh", 
    "Naogaon", "Narail", "Narayanganj", "Narsingdi", "Natore", "Nawabganj", "Netrokona", "Nilphamari", 
    "Noakhali", "Pabna", "Panchagarh", "Patuakhali", "Pirojpur", "Rajbari", "Rajshahi", "Rangamati", 
    "Rangpur", "Satkhira", "Shariatpur", "Sherpur", "Sirajganj", "Sunamganj", "Sylhet", "Tangail", "Thakurgaon"
  ];

  let cart = [];

  // 2. DOM Elements
  const productGrid = document.getElementById('productGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cartToggle = document.getElementById('cartToggle');
  const cartClose = document.getElementById('cartClose');
  const cartDrawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('overlay');
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutOverlay = document.getElementById('checkoutOverlay');
  const checkoutClose = document.getElementById('checkoutClose');
  const checkoutForm = document.getElementById('checkoutForm');
  const orderSummary = document.getElementById('orderSummary');
  const toast = document.getElementById('toast');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const citySelect = document.getElementById('city');

  // Populate 64 Districts in City Dropdown
  if (citySelect) {
    citySelect.innerHTML = '<option value="" disabled selected>Select your district</option>';
    districts.forEach(district => {
      const option = document.createElement('option');
      option.value = district;
      option.textContent = district;
      citySelect.appendChild(option);
    });
  }

  // 3. Set Copyright Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // 4. Render Products Function
  function renderProducts(filter = 'all') {
    productGrid.innerHTML = '';
    const filtered = filter === 'all' 
      ? products 
      : products.filter(p => p.category === filter);

    filtered.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-img-wrap">
          <div class="product-img-placeholder">${product.name}</div>
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3 class="product-title">${product.name}</h3>
          <div class="product-price">৳${product.price.toLocaleString()}</div>
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Bag</button>
        </div>
      `;
      productGrid.appendChild(card);
    });
  }

  // 5. Filter Handler
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });

  // 6. Cart Logic & Quantity Controls
  window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    showToast(`${product.name} added to bag`);
  };

  // Quantity বাড়ানো / কমানোর ফাংশন
  window.updateQuantity = function(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;

    if (item.qty <= 0) {
      removeFromCart(productId);
    } else {
      updateCartUI();
    }
  };

  // সম্পূর্ণ প্রোডাক্ট রিমুভ করার ফাংশন
  window.removeFromCart = function(productId) {
    const itemIndex = cart.findIndex(i => i.id === productId);
    if (itemIndex > -1) {
      const removedItemName = cart[itemIndex].name;
      cart.splice(itemIndex, 1);
      updateCartUI();
      showToast(`${removedItemName} removed from bag`);
    }
  };

  function updateCartUI() {
    // Update Count
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalQty;

    // Update List
    cartItems.innerHTML = '';
    if (cart.length === 0) {
      cartItems.innerHTML = '<p style="text-align:center; color: var(--text-muted); margin-top:2rem;">Your bag is empty.</p>';
    } else {
      cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.style.cssText = 'display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; border-bottom:1px solid #eee; padding-bottom:0.5rem;';
        div.innerHTML = `
          <div class="cart-item-details">
            <h4 style="margin:0 0 0.25rem 0;">${item.name}</h4>
            <div class="cart-item-price" style="font-weight:bold;">৳${(item.price * item.qty).toLocaleString()}</div>
            <div class="qty-controls" style="display:flex; align-items:center; gap:8px; margin-top:0.5rem;">
              <button onclick="updateQuantity(${item.id}, -1)" style="padding:2px 8px; cursor:pointer;">-</button>
              <span>${item.qty}</span>
              <button onclick="updateQuantity(${item.id}, 1)" style="padding:2px 8px; cursor:pointer;">+</button>
            </div>
          </div>
          <button onclick="removeFromCart(${item.id})" style="background:none; border:none; color:red; cursor:pointer; font-size:1.2rem;" title="Remove Item">&times;</button>
        `;
        cartItems.appendChild(div);
      });
    }

    // Update Subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartSubtotal.textContent = `৳${subtotal.toLocaleString()}`;
  }

  // 7. Open/Close Drawer
  function toggleCart(open) {
    if (open) {
      cartDrawer.classList.add('active');
      overlay.classList.add('active');
    } else {
      cartDrawer.classList.remove('active');
      overlay.classList.remove('active');
    }
  }

  cartToggle.addEventListener('click', () => toggleCart(true));
  cartClose.addEventListener('click', () => toggleCart(false));
  overlay.addEventListener('click', () => toggleCart(false));

  // 8. Checkout Modal Logic
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast("Your bag is empty!");
      return;
    }
    toggleCart(false);
    
    // Populate Summary
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    orderSummary.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
        <span>Items (${cart.reduce((s, i) => s + i.qty, 0)}):</span>
        <strong>৳${total.toLocaleString()}</strong>
      </div>
      <div style="display:flex; justify-content:space-between;">
        <span>Delivery Charge:</span>
        <strong>Calculated via WhatsApp</strong>
      </div>
    `;

    checkoutOverlay.classList.add('active');
  });

  checkoutClose.addEventListener('click', () => {
    checkoutOverlay.classList.remove('active');
  });

  // 9. Handle Order Form Submit
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const orderId = 'IHS-' + Math.floor(100000 + Math.random() * 900000);
    const name = document.getElementById('fullName').value;
    const phone = document.getElementById('phone').value;
    const city = citySelect ? citySelect.value : document.getElementById('city').value;
    const address = document.getElementById('address').value;
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    // WhatsApp Message String
    let itemSummary = cart.map(i => `${i.name} (x${i.qty})`).join(', ');
    const waMsg = encodeURIComponent(
      `Assalamu Alaikum, I would like to confirm my order:\n\n` +
      `*Order ID:* ${orderId}\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      `*District:* ${city}\n` +
      `*Address:* ${address}\n` +
      `*Items:* ${itemSummary}\n` +
      `*Total:* ৳${total.toLocaleString()}`
    );

    document.getElementById('confOrderId').textContent = orderId;
    document.getElementById('waOrderLink').href = `https://wa.me/+8801966505071?text=${waMsg}`;

    // Toggle Views
    checkoutForm.style.display = 'none';
    document.getElementById('confirmation').style.display = 'block';

    // Reset Cart
    cart = [];
    updateCartUI();
  });

  // 10. Toast Notification Helper
  function showToast(message) {
    toast.querySelector('span').textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // 11. Mobile Navigation Toggle
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Initial Dynamic Render
  renderProducts();
});