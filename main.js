
  /**
   * IHSAN APPARELS — INTERACTIVE ENGINE
   */
  document.addEventListener('DOMContentLoaded', () => {

    // 1. Dynamic Catalog Data
    const products = [
      { id: 1, name: "Noor Silk Abaya", category: "abaya", price: 6800 },
      { id: 2, name: "Sultan Handloom Panjabi", category: "panjabi", price: 4200 },
      { id: 3, name: "Medina Chiffon Hijab", category: "hijab", price: 1250 },
      { id: 4, name: "Royal Zari Kaftan", category: "kaftan", price: 8500 },
      { id: 5, name: "Zahra Open Abaya", category: "abaya", price: 7400 },
      { id: 6, name: "Executive Cotton Panjabi", category: "panjabi", price: 3800 },
      { id: 7, name: "Satin Silk Hijab Set", category: "hijab", price: 2100 },
      { id: 8, name: "Velvet Evening Kaftan", category: "kaftan", price: 11200 }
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

    // 6. Cart Logic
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
          div.innerHTML = `
            <div class="cart-item-details">
              <h4>${item.name}</h4>
              <p style="font-size:0.85rem; color:var(--text-muted);">Qty: ${item.qty}</p>
              <div class="cart-item-price">৳${(item.price * item.qty).toLocaleString()}</div>
            </div>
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
        <div style="display:flex; justify-between; margin-bottom:0.5rem;">
          <span>Items (${cart.reduce((s, i) => s + i.qty, 0)}):</span>
          <strong>৳${total.toLocaleString()}</strong>
        </div>
        <div style="display:flex; justify-between;">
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
      const city = document.getElementById('city').value;
      const address = document.getElementById('address').value;
      const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

      // WhatsApp Message String
      let itemSummary = cart.map(i => `${i.name} (x${i.qty})`).join(', ');
      const waMsg = encodeURIComponent(
        `Assalamu Alaikum, I would like to confirm my order:\n\n` +
        `*Order ID:* ${orderId}\n` +
        `*Name:* ${name}\n` +
        `*Phone:* ${phone}\n` +
        `*Address:* ${address}, ${city}\n` +
        `*Items:* ${itemSummary}\n` +
        `*Total:* ৳${total.toLocaleString()}`
      );

      document.getElementById('confOrderId').textContent = orderId;
      document.getElementById('waOrderLink').href = `https://wa.me/8801700000000?text=${waMsg}`;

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