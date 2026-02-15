
const restaurants = [
  {
    id: 1,
    name: "Pizza Palace",
    cuisine: "Italian, Pizza, Fast Food",
    rating: 4.5,
    deliveryTime: 25,
    priceRange: "₹₹",
    emoji: "🍕",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    offer: "50% OFF",
    veg: false,
    new: false
  },
  {
    id: 2,
    name: "Spice Garden",
    cuisine: "North Indian, Mughlai, Biryani",
    rating: 4.3,
    deliveryTime: 35,
    priceRange: "₹₹₹",
    emoji: "🍛",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    offer: "30% OFF",
    veg: true,
    new: false
  },
  {
    id: 3,
    name: "Dragon Wok",
    cuisine: "Chinese, Asian, Noodles",
    rating: 4.6,
    deliveryTime: 20,
    priceRange: "₹₹",
    emoji: "🍜",
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    offer: "",
    veg: false,
    new: true
  },
  {
    id: 4,
    name: "Burger Junction",
    cuisine: "American, Burgers, Fast Food",
    rating: 4.4,
    deliveryTime: 15,
    priceRange: "₹",
    emoji: "🍔",
    gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    offer: "Buy 1 Get 1",
    veg: false,
    new: false
  },
  {
    id: 5,
    name: "Sushi Station",
    cuisine: "Japanese, Sushi, Asian",
    rating: 4.7,
    deliveryTime: 40,
    priceRange: "₹₹₹₹",
    emoji: "🍣",
    gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    offer: "",
    veg: false,
    new: true
  },
  {
    id: 6,
    name: "Taco Fiesta",
    cuisine: "Mexican, Tacos, Burritos",
    rating: 4.2,
    deliveryTime: 30,
    priceRange: "₹₹",
    emoji: "🌮",
    gradient: "linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)",
    offer: "20% OFF",
    veg: false,
    new: false
  },
  {
    id: 7,
    name: "Dosa Corner",
    cuisine: "South Indian, Dosa, Idli",
    rating: 4.5,
    deliveryTime: 25,
    priceRange: "₹",
    emoji: "🥞",
    gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    offer: "",
    veg: true,
    new: false
  },
  {
    id: 8,
    name: "Dessert Dreams",
    cuisine: "Desserts, Ice Cream, Bakery",
    rating: 4.8,
    deliveryTime: 20,
    priceRange: "₹₹",
    emoji: "🍰",
    gradient: "linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)",
    offer: "Free Delivery",
    veg: true,
    new: true
  },
  {
    id: 9,
    name: "Kebab Kingdom",
    cuisine: "Mughlai, Kebabs, Tandoor",
    rating: 4.4,
    deliveryTime: 35,
    priceRange: "₹₹₹",
    emoji: "🍖",
    gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
    offer: "",
    veg: false,
    new: false
  },
  {
    id: 10,
    name: "Pasta Paradise",
    cuisine: "Italian, Pasta, Continental",
    rating: 4.3,
    deliveryTime: 30,
    priceRange: "₹₹",
    emoji: "🍝",
    gradient: "linear-gradient(135deg, #f77062 0%, #fe5196 100%)",
    offer: "40% OFF",
    veg: false,
    new: false
  },
  {
    id: 11,
    name: "Salad Bar",
    cuisine: "Healthy, Salads, Smoothies",
    rating: 4.6,
    deliveryTime: 15,
    priceRange: "₹₹",
    emoji: "🥗",
    gradient: "linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)",
    offer: "",
    veg: true,
    new: true
  },
  {
    id: 12,
    name: "BBQ Nation",
    cuisine: "BBQ, Grills, Continental",
    rating: 4.5,
    deliveryTime: 45,
    priceRange: "₹₹₹₹",
    emoji: "🥩",
    gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
    offer: "25% OFF",
    veg: false,
    new: false
  }
];

// Menu Items Data
const menuItems = [
  // Pizza Palace (id: 1)
  { id: 101, restaurantId: 1, category: "Recommended", name: "Margherita Pizza", description: "Classic pizza with tomato sauce, mozzarella, and basil", price: 299, veg: true, emoji: "🍕", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
  { id: 102, restaurantId: 1, category: "Recommended", name: "Pepperoni Pizza", description: "Loaded with pepperoni and extra cheese", price: 399, veg: false, emoji: "🍕", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
  { id: 103, restaurantId: 1, category: "Pizzas", name: "Veggie Supreme", description: "Bell peppers, onions, mushrooms, olives", price: 349, veg: true, emoji: "🍕", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
  { id: 104, restaurantId: 1, category: "Pizzas", name: "BBQ Chicken", description: "Grilled chicken with BBQ sauce", price: 429, veg: false, emoji: "🍕", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
  { id: 105, restaurantId: 1, category: "Sides", name: "Garlic Bread", description: "Crispy bread with garlic butter", price: 129, veg: true, emoji: "🥖", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
  { id: 106, restaurantId: 1, category: "Beverages", name: "Coke", description: "Chilled Coca-Cola", price: 60, veg: true, emoji: "🥤", gradient: "linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)" },

  // Spice Garden (id: 2)
  { id: 201, restaurantId: 2, category: "Recommended", name: "Chicken Biryani", description: "Aromatic basmati rice with tender chicken", price: 349, veg: false, emoji: "🍛", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
  { id: 202, restaurantId: 2, category: "Recommended", name: "Paneer Butter Masala", description: "Cottage cheese in rich tomato gravy", price: 279, veg: true, emoji: "🍛", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
  { id: 203, restaurantId: 2, category: "Starters", name: "Tandoori Chicken", description: "Grilled chicken with Indian spices", price: 329, veg: false, emoji: "🍗", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
  { id: 204, restaurantId: 2, category: "Main Course", name: "Dal Makhani", description: "Creamy black lentils", price: 229, veg: true, emoji: "🍲", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
  { id: 205, restaurantId: 2, category: "Breads", name: "Butter Naan", description: "Soft Indian bread with butter", price: 49, veg: true, emoji: "🫓", gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)" },
  { id: 206, restaurantId: 2, category: "Desserts", name: "Gulab Jamun", description: "Sweet milk dumplings in sugar syrup", price: 89, veg: true, emoji: "🍡", gradient: "linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)" },

  // Dragon Wok (id: 3)
  { id: 301, restaurantId: 3, category: "Recommended", name: "Hakka Noodles", description: "Stir-fried noodles with vegetables", price: 199, veg: true, emoji: "🍜", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
  { id: 302, restaurantId: 3, category: "Recommended", name: "Manchurian", description: "Crispy vegetable balls in spicy sauce", price: 229, veg: true, emoji: "🥟", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
  { id: 303, restaurantId: 3, category: "Noodles", name: "Schezwan Noodles", description: "Spicy noodles with Schezwan sauce", price: 219, veg: true, emoji: "🍜", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
  { id: 304, restaurantId: 3, category: "Rice", name: "Fried Rice", description: "Wok-tossed rice with vegetables", price: 189, veg: true, emoji: "🍚", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
  { id: 305, restaurantId: 3, category: "Starters", name: "Spring Rolls", description: "Crispy vegetable spring rolls", price: 159, veg: true, emoji: "🥢", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
  { id: 306, restaurantId: 3, category: "Soups", name: "Hot & Sour Soup", description: "Tangy and spicy soup", price: 129, veg: true, emoji: "🍲", gradient: "linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)" },

  // Burger Junction (id: 4)
  { id: 401, restaurantId: 4, category: "Recommended", name: "Classic Burger", description: "Beef patty with lettuce, tomato, cheese", price: 179, veg: false, emoji: "🍔", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
  { id: 402, restaurantId: 4, category: "Recommended", name: "Veg Burger", description: "Crispy veggie patty with special sauce", price: 149, veg: true, emoji: "🍔", gradient: "linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)" },
  { id: 403, restaurantId: 4, category: "Burgers", name: "Chicken Burger", description: "Grilled chicken with mayo", price: 199, veg: false, emoji: "🍔", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
  { id: 404, restaurantId: 4, category: "Sides", name: "French Fries", description: "Crispy golden fries", price: 99, veg: true, emoji: "🍟", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
  { id: 405, restaurantId: 4, category: "Sides", name: "Onion Rings", description: "Crispy battered onion rings", price: 119, veg: true, emoji: "🧅", gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)" },
  { id: 406, restaurantId: 4, category: "Beverages", name: "Milkshake", description: "Thick chocolate milkshake", price: 129, veg: true, emoji: "🥤", gradient: "linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)" }
];

// ===== CART FUNCTIONS =====

function getCart() {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'block' : 'none';
  }
}

// ===== ORDER FUNCTIONS =====

function getOrders() {
  const orders = localStorage.getItem('orders');
  return orders ? JSON.parse(orders) : getSampleOrders();
}

function getSampleOrders() {
  // Sample orders for demonstration
  return [
    {
      id: 1,
      restaurant: "Pizza Palace",
      items: [
        { id: 101, name: "Margherita Pizza", price: 299, quantity: 2, veg: true },
        { id: 105, name: "Garlic Bread", price: 129, quantity: 1, veg: true }
      ],
      total: 767,
      status: "delivered",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 2,
      restaurant: "Spice Garden",
      items: [
        { id: 201, name: "Chicken Biryani", price: 349, quantity: 1, veg: false },
        { id: 203, name: "Tandoori Chicken", price: 329, quantity: 1, veg: false }
      ],
      total: 753,
      status: "in-progress",
      date: new Date().toISOString()
    },
    {
      id: 3,
      restaurant: "Dragon Wok",
      items: [
        { id: 301, name: "Hakka Noodles", price: 199, quantity: 2, veg: true },
        { id: 302, name: "Manchurian", price: 229, quantity: 1, veg: true }
      ],
      total: 672,
      status: "delivered",
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];
}

// ===== USER MANAGEMENT FUNCTIONS =====

function getUsers() {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
}

function getCurrentUser() {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
}

function updateCurrentUser(updatedUser) {
  localStorage.setItem('currentUser', JSON.stringify(updatedUser));

  // Also update in users array
  const users = getUsers();
  const index = users.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users[index] = updatedUser;
    localStorage.setItem('users', JSON.stringify(users));
  }
}

function logout() {
  localStorage.removeItem('currentUser');
  localStorage.removeItem('rememberMe');
  window.location.href = 'signin.html';
}

function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'signin.html';
    return false;
  }
  return true;
}

// ===== COUPON FUNCTIONS =====

const availableCoupons = [
  { code: 'WELCOME50', discount: 50, minOrder: 200, description: '₹50 off on orders above ₹200' },
  { code: 'FEAST100', discount: 100, minOrder: 500, description: '₹100 off on orders above ₹500' },
  { code: 'SAVE20', discount: 20, minOrder: 0, description: '₹20 off on all orders' },
  { code: 'BIGSAVE', discount: 150, minOrder: 1000, description: '₹150 off on orders above ₹1000' }
];

function applyCoupon(code, orderTotal) {
  const coupon = availableCoupons.find(c => c.code === code.toUpperCase());

  if (!coupon) {
    return { success: false, message: 'Invalid coupon code' };
  }

  if (orderTotal < coupon.minOrder) {
    return {
      success: false,
      message: `Minimum order of ₹${coupon.minOrder} required for this coupon`
    };
  }

  return {
    success: true,
    discount: coupon.discount,
    message: `Coupon applied! You saved ₹${coupon.discount}`
  };
}

function getAppliedCoupon() {
  const coupon = localStorage.getItem('appliedCoupon');
  return coupon ? JSON.parse(coupon) : null;
}

function saveAppliedCoupon(coupon) {
  localStorage.setItem('appliedCoupon', JSON.stringify(coupon));
}

function clearAppliedCoupon() {
  localStorage.removeItem('appliedCoupon');
}

// ===== NOTIFICATION FUNCTIONS =====

function showNotification(title, message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;

  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️'
  };

  notification.innerHTML = `
    <div class="notification-icon">${icons[type] || icons.info}</div>
    <div class="notification-content">
      <div class="notification-title">${title}</div>
      <div class="notification-message">${message}</div>
    </div>
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideOut {
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ===== UTILITY FUNCTIONS =====

function formatPrice(price) {
  return `₹${price}`;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function formatTime(dateString) {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

// ===== INITIALIZATION =====

// Initialize cart badge on all pages
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
});
