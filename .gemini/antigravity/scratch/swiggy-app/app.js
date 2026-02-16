

const restaurants = [
  { id: 1, name: "Pizza Palace", cuisine: "Italian, Pizza, Fast Food", rating: 4.5, deliveryTime: 25, priceRange: "₹₹", emoji: "🍕", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", offer: "50% OFF", veg: false, new: false },
  { id: 2, name: "Spice Garden", cuisine: "North Indian, Mughlai, Biryani", rating: 4.3, deliveryTime: 35, priceRange: "₹₹₹", emoji: "🍛", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", offer: "30% OFF", veg: true, new: false },
  { id: 3, name: "Dragon Wok", cuisine: "Chinese, Asian, Noodles", rating: 4.6, deliveryTime: 20, priceRange: "₹₹", emoji: "🍜", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)", offer: "", veg: false, new: true },
  { id: 4, name: "Burger Junction", cuisine: "American, Burgers, Fast Food", rating: 4.4, deliveryTime: 15, priceRange: "₹", emoji: "🍔", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)", offer: "Buy 1 Get 1", veg: false, new: false },
  { id: 5, name: "Sushi Station", cuisine: "Japanese, Sushi, Asian", rating: 4.7, deliveryTime: 40, priceRange: "₹₹₹₹", emoji: "🍣", gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)", offer: "", veg: false, new: true },
  { id: 6, name: "Taco Fiesta", cuisine: "Mexican, Tacos, Burritos", rating: 4.2, deliveryTime: 30, priceRange: "₹₹", emoji: "🌮", gradient: "linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)", offer: "20% OFF", veg: false, new: false },
  { id: 7, name: "Dosa Corner", cuisine: "South Indian, Dosa, Idli", rating: 4.5, deliveryTime: 25, priceRange: "₹", emoji: "🥞", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)", offer: "", veg: true, new: false },
  { id: 8, name: "Dessert Dreams", cuisine: "Desserts, Ice Cream, Bakery", rating: 4.8, deliveryTime: 20, priceRange: "₹₹", emoji: "🍰", gradient: "linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)", offer: "Free Delivery", veg: true, new: true },
  { id: 9, name: "Kebab Kingdom", cuisine: "Mughlai, Kebabs, Tandoor", rating: 4.4, deliveryTime: 35, priceRange: "₹₹₹", emoji: "🍖", gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)", offer: "", veg: false, new: false },
  { id: 10, name: "Pasta Paradise", cuisine: "Italian, Pasta, Continental", rating: 4.3, deliveryTime: 30, priceRange: "₹₹", emoji: "🍝", gradient: "linear-gradient(135deg, #f77062 0%, #fe5196 100%)", offer: "40% OFF", veg: false, new: false },
  { id: 11, name: "Salad Bar", cuisine: "Healthy, Salads, Smoothies", rating: 4.6, deliveryTime: 15, priceRange: "₹₹", emoji: "🥗", gradient: "linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)", offer: "", veg: true, new: true },
  { id: 12, name: "BBQ Nation", cuisine: "BBQ, Grills, Continental", rating: 4.5, deliveryTime: 45, priceRange: "₹₹₹₹", emoji: "🥩", gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)", offer: "25% OFF", veg: false, new: false },
  { id: 13, name: "Ramen House", cuisine: "Japanese, Ramen, Noodles", rating: 4.7, deliveryTime: 30, priceRange: "₹₹₹", emoji: "🍜", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "15% OFF", veg: false, new: true },
  { id: 14, name: "Waffle World", cuisine: "Desserts, Waffles, Breakfast", rating: 4.4, deliveryTime: 20, priceRange: "₹₹", emoji: "🧇", gradient: "linear-gradient(135deg, #fab1a0 0%, #ff7675 100%)", offer: "", veg: true, new: false },
  { id: 15, name: "Curry Express", cuisine: "Indian, Curry, Rice", rating: 4.3, deliveryTime: 25, priceRange: "₹₹", emoji: "🍛", gradient: "linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)", offer: "35% OFF", veg: true, new: false },
  { id: 16, name: "Seafood Shack", cuisine: "Seafood, Fish, Coastal", rating: 4.6, deliveryTime: 40, priceRange: "₹₹₹₹", emoji: "🦞", gradient: "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)", offer: "", veg: false, new: true },
  { id: 17, name: "Sandwich Stop", cuisine: "Sandwiches, Wraps, Fast Food", rating: 4.2, deliveryTime: 15, priceRange: "₹", emoji: "🥪", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "Buy 2 Get 1", veg: true, new: false },
  { id: 18, name: "Momos Mania", cuisine: "Tibetan, Momos, Dumplings", rating: 4.5, deliveryTime: 20, priceRange: "₹", emoji: "🥟", gradient: "linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)", offer: "20% OFF", veg: true, new: true },
  { id: 19, name: "Steak House", cuisine: "American, Steaks, Grills", rating: 4.8, deliveryTime: 45, priceRange: "₹₹₹₹", emoji: "🥩", gradient: "linear-gradient(135deg, #d63031 0%, #2d3436 100%)", offer: "", veg: false, new: false },
  { id: 20, name: "Pho Kitchen", cuisine: "Vietnamese, Pho, Soups", rating: 4.4, deliveryTime: 30, priceRange: "₹₹", emoji: "🍲", gradient: "linear-gradient(135deg, #55efc4 0%, #00b894 100%)", offer: "25% OFF", veg: false, new: true },
  { id: 21, name: "Pancake Paradise", cuisine: "Breakfast, Pancakes, Desserts", rating: 4.6, deliveryTime: 20, priceRange: "₹₹", emoji: "🥞", gradient: "linear-gradient(135deg, #fdcb6e 0%, #e17055 100%)", offer: "", veg: true, new: false },
  { id: 22, name: "Falafel Factory", cuisine: "Middle Eastern, Falafel, Wraps", rating: 4.3, deliveryTime: 25, priceRange: "₹₹", emoji: "🧆", gradient: "linear-gradient(135deg, #fab1a0 0%, #e17055 100%)", offer: "30% OFF", veg: true, new: true },
  { id: 23, name: "Noodle Bar", cuisine: "Asian, Noodles, Soups", rating: 4.5, deliveryTime: 20, priceRange: "₹₹", emoji: "🍜", gradient: "linear-gradient(135deg, #ff7675 0%, #d63031 100%)", offer: "", veg: false, new: false },
  { id: 24, name: "Smoothie Station", cuisine: "Beverages, Smoothies, Healthy", rating: 4.7, deliveryTime: 15, priceRange: "₹₹", emoji: "🥤", gradient: "linear-gradient(135deg, #81ecec 0%, #00cec9 100%)", offer: "Free Delivery", veg: true, new: true },
  { id: 25, name: "Croissant Cafe", cuisine: "French, Bakery, Coffee", rating: 4.4, deliveryTime: 25, priceRange: "₹₹₹", emoji: "🥐", gradient: "linear-gradient(135deg, #fdcb6e 0%, #e17055 100%)", offer: "20% OFF", veg: true, new: false },
  { id: 26, name: "Tandoori Nights", cuisine: "North Indian, Tandoor, BBQ", rating: 4.6, deliveryTime: 35, priceRange: "₹₹₹", emoji: "🍗", gradient: "linear-gradient(135deg, #e17055 0%, #d63031 100%)", offer: "", veg: false, new: false },
  { id: 27, name: "Bagel Bites", cuisine: "American, Bagels, Breakfast", rating: 4.2, deliveryTime: 20, priceRange: "₹₹", emoji: "🥯", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "15% OFF", veg: true, new: true },
  { id: 28, name: "Poke Bowl", cuisine: "Hawaiian, Poke, Healthy", rating: 4.8, deliveryTime: 25, priceRange: "₹₹₹", emoji: "🥙", gradient: "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)", offer: "", veg: false, new: true },
  { id: 29, name: "Tiffin Time", cuisine: "Indian, Homestyle, Thali", rating: 4.5, deliveryTime: 30, priceRange: "₹₹", emoji: "🍱", gradient: "linear-gradient(135deg, #fdcb6e 0%, #fab1a0 100%)", offer: "25% OFF", veg: true, new: false },
  { id: 30, name: "Wings & Things", cuisine: "American, Wings, Fast Food", rating: 4.4, deliveryTime: 25, priceRange: "₹₹", emoji: "🍗", gradient: "linear-gradient(135deg, #ff7675 0%, #d63031 100%)", offer: "Buy 1 Get 1", veg: false, new: false },
  { id: 31, name: "Crepe Corner", cuisine: "French, Crepes, Desserts", rating: 4.6, deliveryTime: 20, priceRange: "₹₹", emoji: "🥞", gradient: "linear-gradient(135deg, #fab1a0 0%, #ff7675 100%)", offer: "", veg: true, new: true },
  { id: 32, name: "Biryani Blues", cuisine: "Indian, Biryani, Mughlai", rating: 4.7, deliveryTime: 35, priceRange: "₹₹₹", emoji: "🍛", gradient: "linear-gradient(135deg, #fdcb6e 0%, #e17055 100%)", offer: "40% OFF", veg: false, new: false },
  { id: 33, name: "Taco Truck", cuisine: "Mexican, Tacos, Street Food", rating: 4.3, deliveryTime: 20, priceRange: "₹", emoji: "🌮", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "20% OFF", veg: false, new: true },
  { id: 34, name: "Donut Delight", cuisine: "Desserts, Donuts, Coffee", rating: 4.5, deliveryTime: 15, priceRange: "₹₹", emoji: "🍩", gradient: "linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)", offer: "", veg: true, new: false },
  { id: 35, name: "Shawarma Spot", cuisine: "Middle Eastern, Shawarma, Wraps", rating: 4.4, deliveryTime: 20, priceRange: "₹₹", emoji: "🌯", gradient: "linear-gradient(135deg, #fab1a0 0%, #e17055 100%)", offer: "30% OFF", veg: false, new: true },
  { id: 36, name: "Vegan Vibes", cuisine: "Vegan, Healthy, Organic", rating: 4.8, deliveryTime: 25, priceRange: "₹₹₹", emoji: "🥗", gradient: "linear-gradient(135deg, #55efc4 0%, #00b894 100%)", offer: "", veg: true, new: true },
  { id: 37, name: "Hotdog Haven", cuisine: "American, Hotdogs, Fast Food", rating: 4.2, deliveryTime: 15, priceRange: "₹", emoji: "🌭", gradient: "linear-gradient(135deg, #ff7675 0%, #d63031 100%)", offer: "Buy 2 Get 1", veg: false, new: false },
  { id: 38, name: "Dim Sum Delight", cuisine: "Chinese, Dim Sum, Dumplings", rating: 4.7, deliveryTime: 30, priceRange: "₹₹₹", emoji: "🥟", gradient: "linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)", offer: "25% OFF", veg: false, new: true },
  { id: 39, name: "Quesadilla Queen", cuisine: "Mexican, Quesadillas, Tex-Mex", rating: 4.4, deliveryTime: 20, priceRange: "₹₹", emoji: "🌮", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "", veg: true, new: false },
  { id: 40, name: "Lobster Lab", cuisine: "Seafood, Lobster, Premium", rating: 4.9, deliveryTime: 50, priceRange: "₹₹₹₹", emoji: "🦞", gradient: "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)", offer: "", veg: false, new: true },
  { id: 41, name: "Pretzel Place", cuisine: "German, Pretzels, Snacks", rating: 4.3, deliveryTime: 20, priceRange: "₹₹", emoji: "🥨", gradient: "linear-gradient(135deg, #fdcb6e 0%, #fab1a0 100%)", offer: "15% OFF", veg: true, new: false },
  { id: 42, name: "Chaat Chowk", cuisine: "Indian, Chaat, Street Food", rating: 4.5, deliveryTime: 15, priceRange: "₹", emoji: "🍲", gradient: "linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)", offer: "20% OFF", veg: true, new: true },
  { id: 43, name: "Burrito Bowl", cuisine: "Mexican, Burritos, Bowls", rating: 4.6, deliveryTime: 25, priceRange: "₹₹", emoji: "🌯", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "", veg: false, new: false },
  { id: 44, name: "Cookie Crumbs", cuisine: "Desserts, Cookies, Bakery", rating: 4.4, deliveryTime: 20, priceRange: "₹₹", emoji: "🍪", gradient: "linear-gradient(135deg, #fab1a0 0%, #ff7675 100%)", offer: "Free Delivery", veg: true, new: true },
  { id: 45, name: "Gyro Grill", cuisine: "Greek, Gyros, Mediterranean", rating: 4.5, deliveryTime: 25, priceRange: "₹₹₹", emoji: "🥙", gradient: "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)", offer: "30% OFF", veg: false, new: false },
  { id: 46, name: "Bao Buns", cuisine: "Asian, Bao, Steamed", rating: 4.7, deliveryTime: 30, priceRange: "₹₹", emoji: "🥟", gradient: "linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)", offer: "", veg: true, new: true },
  { id: 47, name: "Nacho Nights", cuisine: "Mexican, Nachos, Tex-Mex", rating: 4.3, deliveryTime: 20, priceRange: "₹₹", emoji: "🌮", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "25% OFF", veg: true, new: false },
  { id: 48, name: "Oyster Bar", cuisine: "Seafood, Oysters, Premium", rating: 4.8, deliveryTime: 45, priceRange: "₹₹₹₹", emoji: "🦪", gradient: "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)", offer: "", veg: false, new: true },
  { id: 49, name: "Pie Palace", cuisine: "Desserts, Pies, Bakery", rating: 4.6, deliveryTime: 25, priceRange: "₹₹", emoji: "🥧", gradient: "linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)", offer: "20% OFF", veg: true, new: false },
  { id: 50, name: "Kebab Express", cuisine: "Turkish, Kebabs, Grills", rating: 4.5, deliveryTime: 30, priceRange: "₹₹₹", emoji: "🍖", gradient: "linear-gradient(135deg, #e17055 0%, #d63031 100%)", offer: "", veg: false, new: false },
  { id: 51, name: "Cupcake Corner", cuisine: "Desserts, Cupcakes, Bakery", rating: 4.7, deliveryTime: 20, priceRange: "₹₹", emoji: "🧁", gradient: "linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)", offer: "15% OFF", veg: true, new: true },
  { id: 52, name: "Paella Place", cuisine: "Spanish, Paella, Seafood", rating: 4.6, deliveryTime: 40, priceRange: "₹₹₹₹", emoji: "🥘", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "", veg: false, new: false },
  { id: 53, name: "Wrap World", cuisine: "Wraps, Healthy, Fast Food", rating: 4.4, deliveryTime: 15, priceRange: "₹₹", emoji: "🌯", gradient: "linear-gradient(135deg, #55efc4 0%, #00b894 100%)", offer: "30% OFF", veg: true, new: true },
  { id: 54, name: "Brownie Bliss", cuisine: "Desserts, Brownies, Chocolate", rating: 4.8, deliveryTime: 20, priceRange: "₹₹", emoji: "🍫", gradient: "linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)", offer: "", veg: true, new: false },
  { id: 55, name: "Risotto Room", cuisine: "Italian, Risotto, Fine Dining", rating: 4.7, deliveryTime: 35, priceRange: "₹₹₹₹", emoji: "🍚", gradient: "linear-gradient(135deg, #fdcb6e 0%, #fab1a0 100%)", offer: "25% OFF", veg: true, new: true },
  { id: 56, name: "Empanada Empire", cuisine: "Latin American, Empanadas", rating: 4.5, deliveryTime: 25, priceRange: "₹₹", emoji: "🥟", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "", veg: false, new: false },
  { id: 57, name: "Gelato Gallery", cuisine: "Desserts, Gelato, Italian", rating: 4.9, deliveryTime: 20, priceRange: "₹₹₹", emoji: "🍨", gradient: "linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)", offer: "20% OFF", veg: true, new: true },
  { id: 58, name: "Tapas Tavern", cuisine: "Spanish, Tapas, Small Plates", rating: 4.6, deliveryTime: 30, priceRange: "₹₹₹", emoji: "🍤", gradient: "linear-gradient(135deg, #fab1a0 0%, #ff7675 100%)", offer: "", veg: false, new: false },
  { id: 59, name: "Churro Chalet", cuisine: "Spanish, Churros, Desserts", rating: 4.4, deliveryTime: 20, priceRange: "₹₹", emoji: "🍩", gradient: "linear-gradient(135deg, #fdcb6e 0%, #e17055 100%)", offer: "Buy 1 Get 1", veg: true, new: true },
  { id: 60, name: "Fondue Factory", cuisine: "Swiss, Fondue, Cheese", rating: 4.7, deliveryTime: 35, priceRange: "₹₹₹₹", emoji: "🧀", gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)", offer: "", veg: true, new: false }
];

// Menu Items Data
// Generate menus for all restaurants dynamically
let menuItems = [];

// Function to generate menu items
function initializeMenus() {
  const categories = ['Recommended', 'Main Course', 'Starters', 'Desserts', 'Beverages'];
  const vegItems = [
    { name: 'Paneer Tikka', emoji: '🧀', price: 249 }, { name: 'Veg Biryani', emoji: '🍛', price: 199 },
    { name: 'Mushroom Pizza', emoji: '🍕', price: 299 }, { name: 'Veggie Burger', emoji: '🍔', price: 149 },
    { name: 'Spring Rolls', emoji: '🥢', price: 159 }, { name: 'Falafel Wrap', emoji: '🌯', price: 179 },
    { name: 'Margherita Pizza', emoji: '🍕', price: 279 }, { name: 'Veg Noodles', emoji: '🍜', price: 189 }
  ];
  const nonVegItems = [
    { name: 'Chicken Tikka', emoji: '🍗', price: 299 }, { name: 'Chicken Biryani', emoji: '🍛', price: 349 },
    { name: 'Pepperoni Pizza', emoji: '🍕', price: 399 }, { name: 'Beef Burger', emoji: '🍔', price: 229 },
    { name: 'Chicken Wings', emoji: '🍗', price: 249 }, { name: 'Fish Tacos', emoji: '🌮', price: 279 }
  ];

  let menuId = 1000;
  for (let restId = 1; restId <= 60; restId++) {
    for (let i = 0; i < 6; i++) {
      const isVeg = Math.random() > 0.4;
      const item = (isVeg ? vegItems : nonVegItems)[Math.floor(Math.random() * (isVeg ? vegItems : nonVegItems).length)];
      menuItems.push({
        id: menuId++, restaurantId: restId, category: i < 2 ? 'Recommended' : categories[Math.floor(Math.random() * categories.length)],
        name: item.name, description: `Delicious ${item.name.toLowerCase()}`, price: item.price + Math.floor(Math.random() * 100),
        veg: isVeg, emoji: item.emoji, gradient: `linear-gradient(135deg, hsl(${Math.random() * 360}, 70%, 60%), hsl(${Math.random() * 360}, 70%, 70%))`
      });
    }
  }
}

initializeMenus();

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

// ===== OTP FUNCTIONS =====

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function saveOTP(mobile, otp) {
  const otpData = {
    mobile,
    otp,
    timestamp: Date.now(),
    expiresIn: 5 * 60 * 1000 // 5 minutes
  };
  localStorage.setItem('pendingOTP', JSON.stringify(otpData));
  return otp;
}

function verifyOTP(mobile, enteredOTP) {
  const storedData = localStorage.getItem('pendingOTP');
  if (!storedData) {
    return { success: false, message: 'No OTP found. Please request a new one.' };
  }

  const otpData = JSON.parse(storedData);

  // Check if OTP expired
  if (Date.now() - otpData.timestamp > otpData.expiresIn) {
    localStorage.removeItem('pendingOTP');
    return { success: false, message: 'OTP expired. Please request a new one.' };
  }

  // Check if mobile matches
  if (otpData.mobile !== mobile) {
    return { success: false, message: 'Mobile number mismatch.' };
  }

  // Verify OTP
  if (otpData.otp === enteredOTP) {
    localStorage.removeItem('pendingOTP');
    return { success: true, message: 'OTP verified successfully!' };
  }

  return { success: false, message: 'Invalid OTP. Please try again.' };
}

// ===== SETTINGS FUNCTIONS =====

function getDefaultSettings() {
  return {
    notifications: {
      orderUpdates: true,
      offers: true,
      recommendations: false
    },
    privacy: {
      dataSharing: false,
      personalizedAds: true
    },
    preferences: {
      vegOnly: false,
      language: 'en',
      theme: 'auto'
    }
  };
}

function getUserSettings() {
  const settings = localStorage.getItem('userSettings');
  return settings ? JSON.parse(settings) : getDefaultSettings();
}

function updateUserSettings(newSettings) {
  localStorage.setItem('userSettings', JSON.stringify(newSettings));
  applyTheme(newSettings.preferences.theme);
  return newSettings;
}

// Apply theme mode
function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

// Filter restaurants by vegetarian preference
function getFilteredRestaurants() {
  const settings = getUserSettings();
  if (settings.preferences.vegOnly) {
    return restaurants.filter(r => r.veg === true);
  }
  return restaurants;
}

// Filter menu items by vegetarian preference
function getFilteredMenuItems(restaurantId) {
  const settings = getUserSettings();
  const items = menuItems.filter(m => m.restaurantId === restaurantId);
  if (settings.preferences.vegOnly) {
    return items.filter(m => m.veg === true);
  }
  return items;
}

// ===== OFFERS FUNCTIONS =====

function getOffers() {
  return restaurants
    .filter(r => r.offer && r.offer.trim() !== '')
    .map(r => ({
      id: r.id,
      restaurant: r.name,
      emoji: r.emoji,
      gradient: r.gradient,
      offer: r.offer,
      cuisine: r.cuisine,
      rating: r.rating,
      deliveryTime: r.deliveryTime,
      code: `${r.name.toUpperCase().replace(/\s+/g, '')}${Math.floor(Math.random() * 100)}`,
      description: getOfferDescription(r.offer),
      validUntil: getRandomFutureDate()
    }));
}

function getOfferDescription(offer) {
  if (offer.includes('%')) {
    return `Get ${offer} on your order from this restaurant`;
  } else if (offer.toLowerCase().includes('buy')) {
    return `${offer} on selected items`;
  } else if (offer.toLowerCase().includes('free')) {
    return `Enjoy ${offer.toLowerCase()} on all orders`;
  }
  return `Special offer: ${offer}`;
}

function getRandomFutureDate() {
  const now = new Date();
  const hours = Math.floor(Math.random() * 48) + 1; // 1-48 hours
  return new Date(now.getTime() + hours * 60 * 60 * 1000).toISOString();
}

// ===== INITIALIZATION =====

// Initialize cart badge on all pages
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
});
