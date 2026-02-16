// Menu items for all 60 restaurants
// This file contains menu data to keep app.js manageable

function generateMenusForAllRestaurants() {
    const menus = [];
    const categories = ['Recommended', 'Main Course', 'Starters', 'Desserts', 'Beverages', 'Sides'];
    const vegItems = [
        { name: 'Paneer Tikka', emoji: '🧀', price: 249 },
        { name: 'Veg Biryani', emoji: '🍛', price: 199 },
        { name: 'Mushroom Pizza', emoji: '🍕', price: 299 },
        { name: 'Veggie Burger', emoji: '🍔', price: 149 },
        { name: 'Spring Rolls', emoji: '🥢', price: 159 },
        { name: 'Falafel Wrap', emoji: '🌯', price: 179 },
        { name: 'Margherita Pizza', emoji: '🍕', price: 279 },
        { name: 'Veg Noodles', emoji: '🍜', price: 189 }
    ];

    const nonVegItems = [
        { name: 'Chicken Tikka', emoji: '🍗', price: 299 },
        { name: 'Chicken Biryani', emoji: '🍛', price: 349 },
        { name: 'Pepperoni Pizza', emoji: '🍕', price: 399 },
        { name: 'Beef Burger', emoji: '🍔', price: 229 },
        { name: 'Chicken Wings', emoji: '🍗', price: 249 },
        { name: 'Fish Tacos', emoji: '🌮', price: 279 },
        { name: 'Prawn Curry', emoji: '🍤', price: 399 },
        { name: 'Grilled Chicken', emoji: '🍗', price: 329 }
    ];

    let menuId = 1000;

    for (let restId = 1; restId <= 60; restId++) {
        // Add 6-8 items per restaurant
        const itemCount = 6 + Math.floor(Math.random() * 3);

        for (let i = 0; i < itemCount; i++) {
            const isVeg = Math.random() > 0.4; // 60% veg items
            const itemPool = isVeg ? vegItems : nonVegItems;
            const item = itemPool[Math.floor(Math.random() * itemPool.length)];
            const category = categories[Math.floor(Math.random() * categories.length)];

            menus.push({
                id: menuId++,
                restaurantId: restId,
                category: i < 2 ? 'Recommended' : category,
                name: item.name,
                description: `Delicious ${item.name.toLowerCase()}`,
                price: item.price + Math.floor(Math.random() * 100),
                veg: isVeg,
                emoji: item.emoji,
                gradient: `linear-gradient(135deg, hsl(${Math.random() * 360}, 70%, 60%), hsl(${Math.random() * 360}, 70%, 70%))`
            });
        }
    }

    return menus;
}
