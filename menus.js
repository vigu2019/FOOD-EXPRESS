// Restaurant-specific menu items
// Each restaurant has contextually appropriate items

function generateMenusForAllRestaurants() {
    const menus = [];
    let menuId = 1000;

    // Helper function to add menu items
    const addItem = (restId, category, name, desc, price, veg, emoji) => {
        menus.push({
            id: menuId++,
            restaurantId: restId,
            category,
            name,
            description: desc,
            price,
            veg,
            emoji,
            gradient: `linear-gradient(135deg, hsl(${Math.random() * 360}, 70%, 60%), hsl(${Math.random() * 360}, 70%, 70%))`
        });
    };

    // 1. Pizza Palace - Italian, Pizza, Fast Food
    addItem(1, 'Recommended', 'Margherita Pizza', 'Classic tomato and mozzarella', 299, true, '🍕');
    addItem(1, 'Recommended', 'Pepperoni Pizza', 'Loaded with pepperoni', 399, false, '🍕');
    addItem(1, 'Pizzas', 'Veggie Supreme', 'Loaded with fresh vegetables', 349, true, '🍕');
    addItem(1, 'Pizzas', 'BBQ Chicken Pizza', 'Smoky BBQ chicken', 429, false, '🍕');
    addItem(1, 'Pizzas', 'Four Cheese Pizza', 'Blend of 4 cheeses', 379, true, '🍕');
    addItem(1, 'Sides', 'Garlic Bread', 'Crispy garlic bread', 129, true, '🥖');
    addItem(1, 'Sides', 'Cheese Sticks', 'Mozzarella sticks', 159, true, '🧀');
    addItem(1, 'Beverages', 'Coke', 'Chilled Coca-Cola', 49, true, '🥤');
    addItem(1, 'Beverages', 'Lemonade', 'Fresh lemonade', 69, true, '🍋');

    // 2. Spice Garden - North Indian, Mughlai, Biryani (VEGETARIAN)
    addItem(2, 'Recommended', 'Veg Biryani', 'Fragrant vegetable biryani', 249, true, '🍛');
    addItem(2, 'Recommended', 'Paneer Butter Masala', 'Rich paneer curry', 279, true, '🧀');
    addItem(2, 'Biryanis', 'Hyderabadi Veg Biryani', 'Spiced veg biryani', 269, true, '🍛');
    addItem(2, 'Biryanis', 'Mushroom Biryani', 'Aromatic mushroom biryani', 259, true, '🍛');
    addItem(2, 'Curries', 'Palak Paneer', 'Spinach and paneer', 259, true, '🥬');
    addItem(2, 'Curries', 'Dal Makhani', 'Creamy black lentils', 199, true, '🥘');
    addItem(2, 'Curries', 'Malai Kofta', 'Veggie balls in cream', 289, true, '🥘');
    addItem(2, 'Breads', 'Butter Naan', 'Soft butter naan', 49, true, '🫓');
    addItem(2, 'Breads', 'Garlic Naan', 'Garlic-flavored naan', 59, true, '🫓');
    addItem(2, 'Beverages', 'Lassi', 'Sweet yogurt drink', 79, true, '🥛');

    // 3. Dragon Wok - Chinese, Asian, Noodles
    addItem(3, 'Recommended', 'Hakka Noodles', 'Stir-fried noodles', 189, true, '🍜');
    addItem(3, 'Recommended', 'Chicken Fried Rice', 'Wok-tossed fried rice', 229, false, '🍚');
    addItem(3, 'Noodles', 'Schezwan Noodles', 'Spicy Schezwan noodles', 199, true, '🍜');
    addItem(3, 'Noodles', 'Singapore Noodles', 'Curry-flavored noodles', 219, false, '🍜');
    addItem(3, 'Rice', 'Veg Fried Rice', 'Mixed vegetable fried rice', 179, true, '🍚');
    addItem(3, 'Starters', 'Spring Rolls', 'Crispy vegetable rolls', 159, true, '🥢');
    addItem(3, 'Starters', 'Chicken Manchurian', 'Indo-Chinese chicken', 249, false, '🍗');
    addItem(3, 'Beverages', 'Green Tea', 'Hot green tea', 59, true, '🍵');

    // 4. Burger Junction - American, Burgers, Fast Food
    addItem(4, 'Recommended', 'Classic Burger', 'Beef patty with cheese', 179, false, '🍔');
    addItem(4, 'Recommended', 'Veggie Burger', 'Crispy veg patty', 149, true, '🍔');
    addItem(4, 'Burgers', 'Chicken Burger', 'Grilled chicken burger', 199, false, '🍔');
    addItem(4, 'Burgers', 'Double Cheese Burger', 'Two patties, extra cheese', 249, false, '🍔');
    addItem(4, 'Burgers', 'Paneer Burger', 'Spiced paneer patty', 169, true, '🍔');
    addItem(4, 'Sides', 'French Fries', 'Crispy golden fries', 99, true, '🍟');
    addItem(4, 'Sides', 'Onion Rings', 'Crispy onion rings', 119, true, '🧅');
    addItem(4, 'Beverages', 'Chocolate Shake', 'Thick chocolate shake', 129, true, '🥤');
    addItem(4, 'Beverages', 'Vanilla Shake', 'Creamy vanilla shake', 129, true, '🥤');

    // 5. Sushi Station - Japanese, Sushi, Asian
    addItem(5, 'Recommended', 'California Roll', 'Crab and avocado roll', 399, false, '🍣');
    addItem(5, 'Recommended', 'Veg Sushi Roll', 'Cucumber and avocado', 329, true, '🍣');
    addItem(5, 'Sushi Rolls', 'Spicy Tuna Roll', 'Tuna with spicy mayo', 449, false, '🍣');
    addItem(5, 'Sushi Rolls', 'Salmon Roll', 'Fresh salmon sushi', 479, false, '🍣');
    addItem(5, 'Sushi Rolls', 'Veggie Tempura Roll', 'Crispy vegetable tempura', 359, true, '🍣');
    addItem(5, 'Sides', 'Edamame', 'Steamed soybeans', 149, true, '🫘');
    addItem(5, 'Sides', 'Miso Soup', 'Traditional miso soup', 129, true, '🍲');
    addItem(5, 'Beverages', 'Green Tea', 'Japanese green tea', 79, true, '🍵');

    // 6. Taco Fiesta - Mexican, Tacos, Burritos
    addItem(6, 'Recommended', 'Chicken Tacos', 'Grilled chicken tacos', 229, false, '🌮');
    addItem(6, 'Recommended', 'Veggie Tacos', 'Bean and corn tacos', 189, true, '🌮');
    addItem(6, 'Tacos', 'Beef Tacos', 'Spiced beef tacos', 249, false, '🌮');
    addItem(6, 'Tacos', 'Fish Tacos', 'Crispy fish tacos', 269, false, '🌮');
    addItem(6, 'Burritos', 'Chicken Burrito', 'Loaded chicken burrito', 279, false, '🌯');
    addItem(6, 'Burritos', 'Bean Burrito', 'Black bean burrito', 229, true, '🌯');
    addItem(6, 'Sides', 'Nachos', 'Cheese nachos', 159, true, '🧀');
    addItem(6, 'Beverages', 'Horchata', 'Mexican rice drink', 89, true, '🥤');

    // 7. Dosa Corner - South Indian, Dosa, Idli
    addItem(7, 'Recommended', 'Masala Dosa', 'Crispy dosa with potato filling', 129, true, '🥞');
    addItem(7, 'Recommended', 'Plain Dosa', 'Thin crispy dosa', 99, true, '🥞');
    addItem(7, 'Dosas', 'Cheese Dosa', 'Dosa with cheese', 149, true, '🥞');
    addItem(7, 'Dosas', 'Mysore Masala Dosa', 'Spicy red chutney dosa', 139, true, '🥞');
    addItem(7, 'Dosas', 'Rava Dosa', 'Crispy semolina dosa', 119, true, '🥞');
    addItem(7, 'Idlis & Vadas', 'Idli (2 pcs)', 'Steamed rice cakes', 79, true, '⚪');
    addItem(7, 'Idlis & Vadas', 'Medu Vada (2 pcs)', 'Crispy lentil donuts', 89, true, '🍩');
    addItem(7, 'Beverages', 'Filter Coffee', 'South Indian filter coffee', 49, true, '☕');
    addItem(7, 'Beverages', 'Fresh Lime Juice', 'Refreshing lime juice', 59, true, '🍋');

    // 8. Dessert Dreams - Desserts, Ice Cream, Bakery
    addItem(8, 'Recommended', 'Chocolate Cake', 'Rich chocolate cake', 179, true, '🍰');
    addItem(8, 'Recommended', 'Vanilla Ice Cream', 'Creamy vanilla ice cream', 129, true, '🍨');
    addItem(8, 'Cakes', 'Red Velvet Cake', 'Classic red velvet', 199, true, '🍰');
    addItem(8, 'Cakes', 'Black Forest Cake', 'Chocolate cherry cake', 189, true, '🍰');
    addItem(8, 'Ice Cream', 'Chocolate Ice Cream', 'Rich chocolate', 129, true, '🍨');
    addItem(8, 'Ice Cream', 'Strawberry Ice Cream', 'Fresh strawberry', 129, true, '🍨');
    addItem(8, 'Pastries', 'Brownie', 'Fudgy chocolate brownie', 99, true, '🍫');
    addItem(8, 'Beverages', 'Milkshake', 'Thick milkshake', 149, true, '🥤');

    // 9. Kebab Kingdom - Mughlai, Kebabs, Tandoor
    addItem(9, 'Recommended', 'Chicken Tikka', 'Tandoori chicken tikka', 299, false, '🍗');
    addItem(9, 'Recommended', 'Paneer Tikka', 'Grilled paneer tikka', 249, true, '🧀');
    addItem(9, 'Kebabs', 'Seekh Kebab', 'Minced meat kebabs', 329, false, '🍖');
    addItem(9, 'Kebabs', 'Malai Kebab', 'Creamy chicken kebabs', 319, false, '🍗');
    addItem(9, 'Tandoor', 'Tandoori Chicken', 'Full tandoori chicken', 449, false, '🍗');
    addItem(9, 'Breads', 'Tandoori Roti', 'Whole wheat roti', 29, true, '🫓');
    addItem(9, 'Breads', 'Butter Naan', 'Soft butter naan', 49, true, '🫓');
    addItem(9, 'Beverages', 'Mint Chaas', 'Spiced buttermilk', 69, true, '🥛');

    // 10. Pasta Paradise - Italian, Pasta, Continental
    addItem(10, 'Recommended', 'Alfredo Pasta', 'Creamy white sauce pasta', 279, true, '🍝');
    addItem(10, 'Recommended', 'Arrabiata Pasta', 'Spicy tomato pasta', 249, true, '🍝');
    addItem(10, 'Pasta', 'Carbonara', 'Bacon and egg pasta', 299, false, '🍝');
    addItem(10, 'Pasta', 'Pesto Pasta', 'Basil pesto pasta', 269, true, '🍝');
    addItem(10, 'Pasta', 'Bolognese', 'Meat sauce pasta', 319, false, '🍝');
    addItem(10, 'Sides', 'Garlic Bread', 'Toasted garlic bread', 119, true, '🥖');
    addItem(10, 'Sides', 'Caesar Salad', 'Classic Caesar salad', 159, true, '🥗');
    addItem(10, 'Beverages', 'Iced Tea', 'Lemon iced tea', 79, true, '🍹');

    // Continue with remaining restaurants (11-60)
    // 11. Salad Bar - Healthy, Salads, Smoothies
    addItem(11, 'Recommended', 'Greek Salad', 'Fresh Greek salad', 229, true, '🥗');
    addItem(11, 'Recommended', 'Caesar Salad', 'Classic Caesar', 249, true, '🥗');
    addItem(11, 'Salads', 'Garden Salad', 'Mixed greens', 199, true, '🥗');
    addItem(11, 'Salads', 'Quinoa Bowl', 'Protein-rich quinoa', 269, true, '🥗');
    addItem(11, 'Smoothies', 'Berry Smoothie', 'Mixed berries', 159, true, '🥤');
    addItem(11, 'Smoothies', 'Green Smoothie', 'Spinach and kale', 179, true, '🥤');
    addItem(11, 'Beverages', 'Fresh Juice', 'Orange juice', 99, true, '🍊');

    // 12. BBQ Nation - BBQ, Grills, Continental
    addItem(12, 'Recommended', 'BBQ Chicken', 'Grilled BBQ chicken', 399, false, '🍗');
    addItem(12, 'Recommended', 'Grilled Paneer', 'Tandoori paneer', 329, true, '🧀');
    addItem(12, 'Grills', 'Lamb Chops', 'Grilled lamb chops', 549, false, '🥩');
    addItem(12, 'Grills', 'Fish Grill', 'Grilled fish fillet', 449, false, '🐟');
    addItem(12, 'Grills', 'Veg Skewers', 'Grilled vegetables', 279, true, '🥒');
    addItem(12, 'Sides', 'Corn on Cob', 'Grilled corn', 129, true, '🌽');
    addItem(12, 'Beverages', 'Mojito', 'Virgin mojito', 119, true, '🍹');

    // 13. Ramen House - Japanese, Ramen, Noodles
    addItem(13, 'Recommended', 'Tonkotsu Ramen', 'Pork bone broth ramen', 349, false, '🍜');
    addItem(13, 'Recommended', 'Veg Ramen', 'Vegetable ramen', 279, true, '🍜');
    addItem(13, 'Ramen', 'Miso Ramen', 'Miso-based ramen', 329, false, '🍜');
    addItem(13, 'Ramen', 'Spicy Ramen', 'Spicy chicken ramen', 339, false, '🍜');
    addItem(13, 'Sides', 'Gyoza', 'Pan-fried dumplings', 189, false, '🥟');
    addItem(13, 'Sides', 'Veg Gyoza', 'Vegetable dumplings', 169, true, '🥟');
    addItem(13, 'Beverages', 'Sake', 'Japanese rice wine', 299, true, '🍶');

    // 14. Waffle World - Desserts, Waffles, Breakfast (VEGETARIAN)
    addItem(14, 'Recommended', 'Belgian Waffle', 'Classic Belgian waffle', 199, true, '🧇');
    addItem(14, 'Recommended', 'Chocolate Waffle', 'Chocolate-drizzled waffle', 229, true, '🧇');
    addItem(14, 'Waffles', 'Strawberry Waffle', 'Fresh strawberries', 249, true, '🧇');
    addItem(14, 'Waffles', 'Nutella Waffle', 'Nutella spread', 269, true, '🧇');
    addItem(14, 'Waffles', 'Blueberry Waffle', 'Fresh blueberries', 239, true, '🧇');
    addItem(14, 'Sides', 'Maple Syrup', 'Pure maple syrup', 49, true, '🍯');
    addItem(14, 'Sides', 'Whipped Cream', 'Fresh whipped cream', 39, true, '🍦');
    addItem(14, 'Beverages', 'Hot Chocolate', 'Rich hot chocolate', 99, true, '☕');

    // 15. Curry Express - Indian, Curry, Rice (VEGETARIAN)
    addItem(15, 'Recommended', 'Veg Curry', 'Mixed vegetable curry', 219, true, '🍛');
    addItem(15, 'Recommended', 'Palak Paneer', 'Spinach and paneer', 249, true, '🥬');
    addItem(15, 'Curries', 'Chole Masala', 'Spicy chickpea curry', 199, true, '🍛');
    addItem(15, 'Curries', 'Paneer Tikka Masala', 'Grilled paneer curry', 269, true, '🧀');
    addItem(15, 'Curries', 'Aloo Gobi', 'Potato and cauliflower', 189, true, '🥔');
    addItem(15, 'Rice', 'Steamed Rice', 'Plain basmati rice', 79, true, '🍚');
    addItem(15, 'Rice', 'Jeera Rice', 'Cumin-flavored rice', 99, true, '🍚');
    addItem(15, 'Beverages', 'Buttermilk', 'Spiced buttermilk', 59, true, '🥛');

    // 16. Seafood Shack - Seafood, Fish, Coastal
    addItem(16, 'Recommended', 'Grilled Fish', 'Fresh grilled fish', 449, false, '🐟');
    addItem(16, 'Recommended', 'Prawn Curry', 'Coastal prawn curry', 499, false, '🍤');
    addItem(16, 'Seafood', 'Lobster Tail', 'Grilled lobster', 799, false, '🦞');
    addItem(16, 'Seafood', 'Crab Masala', 'Spicy crab curry', 599, false, '🦀');
    addItem(16, 'Seafood', 'Fish Fry', 'Crispy fried fish', 399, false, '🐟');
    addItem(16, 'Sides', 'Coleslaw', 'Creamy coleslaw', 99, true, '🥗');
    addItem(16, 'Beverages', 'Lemon Water', 'Fresh lemon water', 49, true, '🍋');

    // 17. Sandwich Stop - Sandwiches, Wraps, Fast Food (VEGETARIAN)
    addItem(17, 'Recommended', 'Veg Sandwich', 'Grilled veg sandwich', 149, true, '🥪');
    addItem(17, 'Recommended', 'Paneer Sandwich', 'Spiced paneer', 159, true, '🥪');
    addItem(17, 'Sandwiches', 'Cheese Sandwich', 'Grilled cheese', 139, true, '🥪');
    addItem(17, 'Sandwiches', 'Mushroom Sandwich', 'Sautéed mushrooms', 169, true, '🥪');
    addItem(17, 'Wraps', 'Veggie Wrap', 'Fresh vegetable wrap', 159, true, '🌯');
    addItem(17, 'Wraps', 'Falafel Wrap', 'Crispy falafel wrap', 169, true, '🌯');
    addItem(17, 'Beverages', 'Cold Coffee', 'Iced coffee', 99, true, '☕');

    // 18. Momos Mania - Tibetan, Momos, Dumplings (VEGETARIAN)
    addItem(18, 'Recommended', 'Veg Momos', 'Steamed veg momos', 129, true, '🥟');
    addItem(18, 'Recommended', 'Paneer Momos', 'Paneer-filled momos', 139, true, '🥟');
    addItem(18, 'Momos', 'Cheese Momos', 'Cheese-filled momos', 149, true, '🥟');
    addItem(18, 'Momos', 'Fried Veg Momos', 'Crispy fried momos', 149, true, '🥟');
    addItem(18, 'Momos', 'Tandoori Veg Momos', 'Grilled tandoori momos', 159, true, '🥟');
    addItem(18, 'Sides', 'Chili Sauce', 'Spicy chili sauce', 29, true, '🌶️');
    addItem(18, 'Beverages', 'Butter Tea', 'Tibetan butter tea', 79, true, '🍵');

    // 19. Steak House - American, Steaks, Grills
    addItem(19, 'Recommended', 'Ribeye Steak', 'Premium ribeye', 799, false, '🥩');
    addItem(19, 'Recommended', 'Sirloin Steak', 'Tender sirloin', 699, false, '🥩');
    addItem(19, 'Steaks', 'T-Bone Steak', 'Classic T-bone', 849, false, '🥩');
    addItem(19, 'Steaks', 'Filet Mignon', 'Premium filet', 899, false, '🥩');
    addItem(19, 'Sides', 'Mashed Potatoes', 'Creamy mashed potatoes', 129, true, '🥔');
    addItem(19, 'Sides', 'Grilled Veggies', 'Seasonal vegetables', 149, true, '🥒');
    addItem(19, 'Beverages', 'Red Wine', 'House red wine', 399, true, '🍷');

    // 20. Pho Kitchen - Vietnamese, Pho, Soups
    addItem(20, 'Recommended', 'Beef Pho', 'Traditional beef pho', 299, false, '🍲');
    addItem(20, 'Recommended', 'Veg Pho', 'Vegetable pho', 249, true, '🍲');
    addItem(20, 'Pho', 'Chicken Pho', 'Chicken noodle soup', 279, false, '🍲');
    addItem(20, 'Pho', 'Seafood Pho', 'Mixed seafood pho', 349, false, '🍲');
    addItem(20, 'Sides', 'Spring Rolls', 'Fresh spring rolls', 149, true, '🥢');
    addItem(20, 'Sides', 'Fried Spring Rolls', 'Crispy rolls', 159, false, '🥢');
    addItem(20, 'Beverages', 'Vietnamese Coffee', 'Iced Vietnamese coffee', 99, true, '☕');

    // 21. Pancake Paradise - Breakfast, Pancakes, Desserts (VEGETARIAN)
    addItem(21, 'Recommended', 'Buttermilk Pancakes', 'Fluffy pancakes', 179, true, '🥞');
    addItem(21, 'Recommended', 'Blueberry Pancakes', 'Fresh blueberries', 199, true, '🥞');
    addItem(21, 'Pancakes', 'Chocolate Chip Pancakes', 'Chocolate chips', 209, true, '🥞');
    addItem(21, 'Pancakes', 'Banana Pancakes', 'Sliced bananas', 189, true, '🥞');
    addItem(21, 'Pancakes', 'Strawberry Pancakes', 'Fresh strawberries', 199, true, '🥞');
    addItem(21, 'Sides', 'Hash Browns', 'Crispy hash browns', 99, true, '🥔');
    addItem(21, 'Sides', 'Scrambled Eggs', 'Fluffy eggs', 99, true, '🍳');
    addItem(21, 'Beverages', 'Orange Juice', 'Fresh OJ', 89, true, '🍊');

    // 22. Falafel Factory - Middle Eastern, Falafel, Wraps
    addItem(22, 'Recommended', 'Falafel Wrap', 'Crispy falafel wrap', 179, true, '🌯');
    addItem(22, 'Recommended', 'Falafel Plate', 'Falafel with hummus', 229, true, '🧆');
    addItem(22, 'Wraps', 'Shawarma Wrap', 'Chicken shawarma', 199, false, '🌯');
    addItem(22, 'Wraps', 'Veggie Wrap', 'Grilled vegetables', 169, true, '🌯');
    addItem(22, 'Sides', 'Hummus', 'Creamy hummus', 119, true, '🥙');
    addItem(22, 'Sides', 'Pita Bread', 'Warm pita', 49, true, '🫓');
    addItem(22, 'Beverages', 'Mint Lemonade', 'Fresh mint lemonade', 89, true, '🍋');

    // 23. Noodle Bar - Asian, Noodles, Soups
    addItem(23, 'Recommended', 'Pad Thai', 'Thai stir-fried noodles', 249, false, '🍜');
    addItem(23, 'Recommended', 'Veg Noodles', 'Stir-fried veg noodles', 199, true, '🍜');
    addItem(23, 'Noodles', 'Udon Noodles', 'Thick Japanese noodles', 229, true, '🍜');
    addItem(23, 'Noodles', 'Chicken Noodles', 'Chicken stir-fry', 239, false, '🍜');
    addItem(23, 'Soups', 'Tom Yum Soup', 'Spicy Thai soup', 179, false, '🍲');
    addItem(23, 'Soups', 'Wonton Soup', 'Dumpling soup', 169, false, '🥟');
    addItem(23, 'Beverages', 'Thai Iced Tea', 'Sweet Thai tea', 99, true, '🍹');

    // 24. Smoothie Station - Beverages, Smoothies, Healthy
    addItem(24, 'Recommended', 'Mango Smoothie', 'Fresh mango smoothie', 159, true, '🥤');
    addItem(24, 'Recommended', 'Berry Blast', 'Mixed berry smoothie', 169, true, '🥤');
    addItem(24, 'Smoothies', 'Green Detox', 'Spinach and kale', 179, true, '🥤');
    addItem(24, 'Smoothies', 'Protein Shake', 'Banana protein shake', 189, true, '🥤');
    addItem(24, 'Smoothies', 'Tropical Smoothie', 'Pineapple and coconut', 169, true, '🥤');
    addItem(24, 'Juices', 'Orange Juice', 'Fresh-squeezed orange', 99, true, '🍊');
    addItem(24, 'Juices', 'Watermelon Juice', 'Fresh watermelon', 89, true, '🍉');
    addItem(24, 'Beverages', 'Coconut Water', 'Fresh coconut water', 79, true, '🥥');

    // 25. Croissant Cafe - French, Bakery, Coffee (VEGETARIAN)
    addItem(25, 'Recommended', 'Butter Croissant', 'Flaky butter croissant', 129, true, '🥐');
    addItem(25, 'Recommended', 'Chocolate Croissant', 'Chocolate-filled', 149, true, '🥐');
    addItem(25, 'Pastries', 'Almond Croissant', 'Almond paste filling', 159, true, '🥐');
    addItem(25, 'Pastries', 'Pain au Chocolat', 'Chocolate pastry', 139, true, '🥐');
    addItem(25, 'Sandwiches', 'Cheese Croissant', 'Savory cheese croissant', 169, true, '🥐');
    addItem(25, 'Sandwiches', 'Veggie Croissant', 'Vegetable croissant', 179, true, '🥐');
    addItem(25, 'Beverages', 'Espresso', 'Strong espresso', 89, true, '☕');
    addItem(25, 'Beverages', 'Cappuccino', 'Frothy cappuccino', 119, true, '☕');

    // 26. Tandoori Nights - North Indian, Tandoor, BBQ
    addItem(26, 'Recommended', 'Tandoori Chicken', 'Full tandoori chicken', 449, false, '🍗');
    addItem(26, 'Recommended', 'Paneer Tikka', 'Grilled paneer', 279, true, '🧀');
    addItem(26, 'Tandoor', 'Chicken Tikka', 'Boneless chicken tikka', 329, false, '🍗');
    addItem(26, 'Tandoor', 'Seekh Kebab', 'Minced meat kebabs', 349, false, '🍖');
    addItem(26, 'Curries', 'Butter Chicken', 'Creamy tomato curry', 329, false, '🍛');
    addItem(26, 'Breads', 'Garlic Naan', 'Garlic-flavored naan', 59, true, '🫓');
    addItem(26, 'Beverages', 'Masala Chai', 'Spiced Indian tea', 49, true, '🍵');

    // 27. Bagel Bites - American, Bagels, Breakfast (VEGETARIAN)
    addItem(27, 'Recommended', 'Plain Bagel', 'Classic plain bagel', 99, true, '🥯');
    addItem(27, 'Recommended', 'Everything Bagel', 'Sesame and poppy seeds', 109, true, '🥯');
    addItem(27, 'Bagels', 'Cream Cheese Bagel', 'With cream cheese', 129, true, '🥯');
    addItem(27, 'Bagels', 'Cinnamon Raisin Bagel', 'Sweet cinnamon bagel', 119, true, '🥯');
    addItem(27, 'Bagels', 'Veggie Bagel', 'Vegetables and cream cheese', 149, true, '🥯');
    addItem(27, 'Bagels', 'Avocado Bagel', 'Fresh avocado spread', 169, true, '🥑');
    addItem(27, 'Sides', 'Hash Browns', 'Crispy hash browns', 89, true, '🥔');
    addItem(27, 'Beverages', 'Coffee', 'Fresh brewed coffee', 79, true, '☕');

    // 28. Poke Bowl - Hawaiian, Poke, Healthy
    addItem(28, 'Recommended', 'Salmon Poke Bowl', 'Fresh salmon poke', 399, false, '🥙');
    addItem(28, 'Recommended', 'Tuna Poke Bowl', 'Ahi tuna poke', 429, false, '🥙');
    addItem(28, 'Poke Bowls', 'Tofu Poke Bowl', 'Marinated tofu', 299, true, '🥙');
    addItem(28, 'Poke Bowls', 'Shrimp Poke Bowl', 'Grilled shrimp', 379, false, '🥙');
    addItem(28, 'Sides', 'Seaweed Salad', 'Fresh seaweed', 129, true, '🥗');
    addItem(28, 'Sides', 'Edamame', 'Steamed soybeans', 99, true, '🫘');
    addItem(28, 'Beverages', 'Coconut Water', 'Fresh coconut', 89, true, '🥥');

    // 29. Tiffin Time - Indian, Homestyle, Thali (VEGETARIAN)
    addItem(29, 'Recommended', 'Veg Thali', 'Complete veg meal', 249, true, '🍱');
    addItem(29, 'Recommended', 'Punjabi Thali', 'North Indian thali', 279, true, '🍱');
    addItem(29, 'Thalis', 'South Indian Thali', 'South Indian meal', 259, true, '🍱');
    addItem(29, 'Thalis', 'Gujarati Thali', 'Sweet and savory thali', 269, true, '🍱');
    addItem(29, 'Curries', 'Dal Tadka', 'Tempered lentils', 149, true, '🥘');
    addItem(29, 'Curries', 'Paneer Curry', 'Home-style paneer', 199, true, '🧀');
    addItem(29, 'Curries', 'Mixed Veg Curry', 'Seasonal vegetables', 179, true, '🥘');
    addItem(29, 'Beverages', 'Chaas', 'Buttermilk', 49, true, '🥛');

    // 30. Wings & Things - American, Wings, Fast Food
    addItem(30, 'Recommended', 'Buffalo Wings', 'Spicy buffalo wings', 299, false, '🍗');
    addItem(30, 'Recommended', 'BBQ Wings', 'Smoky BBQ wings', 299, false, '🍗');
    addItem(30, 'Wings', 'Garlic Parmesan Wings', 'Garlic and cheese', 319, false, '🍗');
    addItem(30, 'Wings', 'Honey Mustard Wings', 'Sweet and tangy', 309, false, '🍗');
    addItem(30, 'Sides', 'French Fries', 'Crispy fries', 99, true, '🍟');
    addItem(30, 'Sides', 'Coleslaw', 'Creamy coleslaw', 79, true, '🥗');
    addItem(30, 'Beverages', 'Pepsi', 'Chilled Pepsi', 49, true, '🥤');

    // 31-60: Continue with similar pattern for remaining restaurants
    // Adding abbreviated menus for remaining restaurants to keep file manageable

    // 31. Crepe Corner (VEGETARIAN)
    addItem(31, 'Recommended', 'Nutella Crepe', 'Chocolate hazelnut', 199, true, '🥞');
    addItem(31, 'Recommended', 'Strawberry Crepe', 'Fresh strawberries', 209, true, '🥞');
    addItem(31, 'Crepes', 'Banana Crepe', 'Sliced bananas', 189, true, '🥞');
    addItem(31, 'Crepes', 'Cheese Crepe', 'Savory cheese crepe', 199, true, '🧀');
    addItem(31, 'Crepes', 'Mushroom Crepe', 'Sautéed mushrooms', 219, true, '🍄');
    addItem(31, 'Beverages', 'Hot Chocolate', 'Rich hot chocolate', 99, true, '☕');

    // 32. Biryani Blues
    addItem(32, 'Recommended', 'Hyderabadi Biryani', 'Authentic Hyderabadi', 379, false, '🍛');
    addItem(32, 'Biryanis', 'Veg Biryani', 'Fragrant veg biryani', 279, true, '🍛');
    addItem(32, 'Biryanis', 'Mutton Biryani', 'Tender mutton', 449, false, '🍛');
    addItem(32, 'Sides', 'Raita', 'Yogurt raita', 59, true, '🥛');

    // 33. Taco Truck
    addItem(33, 'Recommended', 'Street Tacos', 'Authentic street tacos', 189, false, '🌮');
    addItem(33, 'Tacos', 'Fish Tacos', 'Baja-style fish', 219, false, '🌮');
    addItem(33, 'Tacos', 'Veggie Tacos', 'Grilled vegetables', 169, true, '🌮');
    addItem(33, 'Beverages', 'Agua Fresca', 'Fruit water', 79, true, '🍹');

    // 34. Donut Delight
    addItem(34, 'Recommended', 'Glazed Donut', 'Classic glazed', 69, true, '🍩');
    addItem(34, 'Donuts', 'Chocolate Donut', 'Chocolate frosted', 79, true, '🍩');
    addItem(34, 'Donuts', 'Jelly Donut', 'Filled with jelly', 89, true, '🍩');
    addItem(34, 'Beverages', 'Coffee', 'Fresh coffee', 69, true, '☕');

    // 35. Shawarma Spot
    addItem(35, 'Recommended', 'Chicken Shawarma', 'Grilled chicken shawarma', 199, false, '🌯');
    addItem(35, 'Shawarma', 'Beef Shawarma', 'Spiced beef', 219, false, '🌯');
    addItem(35, 'Shawarma', 'Falafel Shawarma', 'Crispy falafel', 179, true, '🌯');
    addItem(35, 'Beverages', 'Ayran', 'Yogurt drink', 69, true, '🥛');

    // 36. Vegan Vibes
    addItem(36, 'Recommended', 'Buddha Bowl', 'Quinoa and veggies', 279, true, '🥗');
    addItem(36, 'Bowls', 'Tofu Bowl', 'Marinated tofu', 259, true, '🥗');
    addItem(36, 'Smoothies', 'Acai Bowl', 'Acai berry bowl', 299, true, '🥤');
    addItem(36, 'Beverages', 'Kombucha', 'Fermented tea', 129, true, '🍵');

    // 37. Hotdog Haven
    addItem(37, 'Recommended', 'Classic Hotdog', 'All-beef hotdog', 129, false, '🌭');
    addItem(37, 'Hotdogs', 'Chili Dog', 'With chili and cheese', 159, false, '🌭');
    addItem(37, 'Hotdogs', 'Veggie Dog', 'Plant-based hotdog', 119, true, '🌭');
    addItem(37, 'Beverages', 'Soda', 'Fountain soda', 49, true, '🥤');

    // 38. Dim Sum Delight
    addItem(38, 'Recommended', 'Har Gow', 'Shrimp dumplings', 249, false, '🥟');
    addItem(38, 'Dim Sum', 'Siu Mai', 'Pork dumplings', 239, false, '🥟');
    addItem(38, 'Dim Sum', 'Veg Dumplings', 'Vegetable dumplings', 219, true, '🥟');
    addItem(38, 'Beverages', 'Jasmine Tea', 'Fragrant tea', 69, true, '🍵');

    // 39. Quesadilla Queen (VEGETARIAN)
    addItem(39, 'Recommended', 'Cheese Quesadilla', 'Melted cheese', 179, true, '🌮');
    addItem(39, 'Recommended', 'Veggie Quesadilla', 'Mixed vegetables', 199, true, '🌮');
    addItem(39, 'Quesadillas', 'Mushroom Quesadilla', 'Sautéed mushrooms', 209, true, '🌮');
    addItem(39, 'Quesadillas', 'Bean Quesadilla', 'Black beans and cheese', 189, true, '🌮');
    addItem(39, 'Quesadillas', 'Paneer Quesadilla', 'Spiced paneer', 219, true, '🌮');
    addItem(39, 'Beverages', 'Margarita', 'Virgin margarita', 99, true, '🍹');

    // 40. Lobster Lab
    addItem(40, 'Recommended', 'Lobster Roll', 'Fresh lobster roll', 699, false, '🦞');
    addItem(40, 'Seafood', 'Grilled Lobster', 'Whole grilled lobster', 999, false, '🦞');
    addItem(40, 'Seafood', 'Lobster Bisque', 'Creamy soup', 449, false, '🍲');
    addItem(40, 'Beverages', 'White Wine', 'Chilled white wine', 399, true, '🍷');

    // 41. Pretzel Place
    addItem(41, 'Recommended', 'Soft Pretzel', 'Warm soft pretzel', 99, true, '🥨');
    addItem(41, 'Pretzels', 'Cheese Pretzel', 'Cheese-filled', 129, true, '🥨');
    addItem(41, 'Pretzels', 'Cinnamon Pretzel', 'Sweet cinnamon', 119, true, '🥨');
    addItem(41, 'Beverages', 'Beer', 'German beer', 199, true, '🍺');

    // 42. Chaat Chowk
    addItem(42, 'Recommended', 'Pani Puri', 'Crispy pani puri', 89, true, '🍲');
    addItem(42, 'Chaat', 'Bhel Puri', 'Puffed rice chaat', 99, true, '🍲');
    addItem(42, 'Chaat', 'Sev Puri', 'Crispy sev puri', 109, true, '🍲');
    addItem(42, 'Beverages', 'Jaljeera', 'Spiced water', 49, true, '🥤');

    // 43. Burrito Bowl
    addItem(43, 'Recommended', 'Chicken Burrito Bowl', 'Rice and chicken', 279, false, '🌯');
    addItem(43, 'Bowls', 'Veggie Bowl', 'Beans and rice', 229, true, '🌯');
    addItem(43, 'Bowls', 'Carnitas Bowl', 'Pulled pork', 299, false, '🌯');
    addItem(43, 'Beverages', 'Horchata', 'Rice drink', 79, true, '🥤');

    // 44. Cookie Crumbs
    addItem(44, 'Recommended', 'Chocolate Chip Cookie', 'Classic cookie', 59, true, '🍪');
    addItem(44, 'Cookies', 'Oatmeal Cookie', 'Oatmeal raisin', 59, true, '🍪');
    addItem(44, 'Cookies', 'Double Chocolate', 'Extra chocolate', 69, true, '🍪');
    addItem(44, 'Beverages', 'Milk', 'Cold milk', 49, true, '🥛');

    // 45. Gyro Grill
    addItem(45, 'Recommended', 'Chicken Gyro', 'Greek chicken gyro', 249, false, '🥙');
    addItem(45, 'Gyros', 'Lamb Gyro', 'Tender lamb', 279, false, '🥙');
    addItem(45, 'Gyros', 'Falafel Gyro', 'Crispy falafel', 219, true, '🥙');
    addItem(45, 'Beverages', 'Greek Coffee', 'Strong coffee', 89, true, '☕');

    // 46. Bao Buns (VEGETARIAN)
    addItem(46, 'Recommended', 'Veggie Bao', 'Vegetable buns', 159, true, '🥟');
    addItem(46, 'Recommended', 'Mushroom Bao', 'Mushroom-filled buns', 169, true, '🥟');
    addItem(46, 'Bao', 'Tofu Bao', 'Crispy tofu buns', 179, true, '🥟');
    addItem(46, 'Bao', 'Paneer Bao', 'Spiced paneer buns', 189, true, '🥟');
    addItem(46, 'Bao', 'Sweet Bao', 'Red bean paste buns', 149, true, '🥟');
    addItem(46, 'Beverages', 'Bubble Tea', 'Milk tea with pearls', 119, true, '🧃');

    // 47. Nacho Nights
    addItem(47, 'Recommended', 'Loaded Nachos', 'Cheese and toppings', 229, true, '🌮');
    addItem(47, 'Nachos', 'Chicken Nachos', 'With grilled chicken', 269, false, '🌮');
    addItem(47, 'Nachos', 'Veggie Nachos', 'Vegetable toppings', 219, true, '🌮');
    addItem(47, 'Beverages', 'Lime Soda', 'Fresh lime soda', 69, true, '🍋');

    // 48. Oyster Bar
    addItem(48, 'Recommended', 'Fresh Oysters', 'Half dozen oysters', 599, false, '🦪');
    addItem(48, 'Seafood', 'Grilled Oysters', 'Garlic butter oysters', 649, false, '🦪');
    addItem(48, 'Seafood', 'Oyster Rockefeller', 'Baked oysters', 699, false, '🦪');
    addItem(48, 'Beverages', 'Champagne', 'Sparkling wine', 499, true, '🍾');

    // 49. Pie Palace (VEGETARIAN)
    addItem(49, 'Recommended', 'Apple Pie', 'Classic apple pie', 179, true, '🥧');
    addItem(49, 'Recommended', 'Pecan Pie', 'Sweet pecan pie', 199, true, '🥧');
    addItem(49, 'Pies', 'Pumpkin Pie', 'Spiced pumpkin pie', 189, true, '🥧');
    addItem(49, 'Pies', 'Cherry Pie', 'Sweet cherry pie', 179, true, '🥧');
    addItem(49, 'Pies', 'Veggie Pot Pie', 'Savory vegetable pie', 219, true, '🥧');
    addItem(49, 'Beverages', 'Vanilla Ice Cream', 'Scoop of ice cream', 79, true, '🍨');

    // 50. Kebab Express
    addItem(50, 'Recommended', 'Doner Kebab', 'Turkish doner', 249, false, '🍖');
    addItem(50, 'Kebabs', 'Shish Kebab', 'Grilled meat skewers', 279, false, '🍖');
    addItem(50, 'Kebabs', 'Veg Kebab', 'Vegetable skewers', 219, true, '🍖');
    addItem(50, 'Beverages', 'Turkish Tea', 'Black tea', 59, true, '🍵');

    // 51. Cupcake Corner
    addItem(51, 'Recommended', 'Vanilla Cupcake', 'Classic vanilla', 89, true, '🧁');
    addItem(51, 'Cupcakes', 'Chocolate Cupcake', 'Rich chocolate', 89, true, '🧁');
    addItem(51, 'Cupcakes', 'Red Velvet Cupcake', 'Red velvet', 99, true, '🧁');
    addItem(51, 'Beverages', 'Latte', 'Creamy latte', 109, true, '☕');

    // 52. Paella Place
    addItem(52, 'Recommended', 'Seafood Paella', 'Traditional seafood paella', 499, false, '🥘');
    addItem(52, 'Paella', 'Chicken Paella', 'Chicken and rice', 429, false, '🥘');
    addItem(52, 'Paella', 'Vegetarian Paella', 'Veggie paella', 379, true, '🥘');
    addItem(52, 'Beverages', 'Sangria', 'Spanish sangria', 199, true, '🍷');

    // 53. Wrap World (VEGETARIAN)
    addItem(53, 'Recommended', 'Veggie Wrap', 'Fresh vegetables', 169, true, '🌯');
    addItem(53, 'Recommended', 'Falafel Wrap', 'Crispy falafel', 179, true, '🌯');
    addItem(53, 'Wraps', 'Paneer Wrap', 'Grilled paneer wrap', 189, true, '🌯');
    addItem(53, 'Wraps', 'Hummus Wrap', 'Hummus and veggies', 159, true, '🌯');
    addItem(53, 'Wraps', 'Greek Wrap', 'Feta and olives', 179, true, '🌯');
    addItem(53, 'Beverages', 'Green Juice', 'Healthy green juice', 129, true, '🥤');

    // 54. Brownie Bliss
    addItem(54, 'Recommended', 'Fudge Brownie', 'Rich chocolate brownie', 119, true, '🍫');
    addItem(54, 'Brownies', 'Walnut Brownie', 'With walnuts', 129, true, '🍫');
    addItem(54, 'Brownies', 'Blondie', 'White chocolate brownie', 119, true, '🍫');
    addItem(54, 'Beverages', 'Chocolate Milk', 'Cold chocolate milk', 79, true, '🥛');

    // 55. Risotto Room (VEGETARIAN)
    addItem(55, 'Recommended', 'Mushroom Risotto', 'Creamy mushroom', 349, true, '🍚');
    addItem(55, 'Recommended', 'Asparagus Risotto', 'Fresh asparagus', 329, true, '🍚');
    addItem(55, 'Risotto', 'Truffle Risotto', 'Black truffle risotto', 449, true, '🍚');
    addItem(55, 'Risotto', 'Pumpkin Risotto', 'Roasted pumpkin', 339, true, '🍚');
    addItem(55, 'Risotto', 'Spinach Risotto', 'Fresh spinach', 319, true, '🍚');
    addItem(55, 'Beverages', 'Italian Wine', 'House wine', 299, true, '🍷');

    // 56. Empanada Empire
    addItem(56, 'Recommended', 'Beef Empanada', 'Spiced beef filling', 129, false, '🥟');
    addItem(56, 'Empanadas', 'Chicken Empanada', 'Chicken filling', 119, false, '🥟');
    addItem(56, 'Empanadas', 'Cheese Empanada', 'Cheese and onion', 109, true, '🥟');
    addItem(56, 'Beverages', 'Mate Tea', 'Argentine tea', 79, true, '🍵');

    // 57. Gelato Gallery
    addItem(57, 'Recommended', 'Pistachio Gelato', 'Authentic pistachio', 179, true, '🍨');
    addItem(57, 'Gelato', 'Chocolate Gelato', 'Rich chocolate', 169, true, '🍨');
    addItem(57, 'Gelato', 'Strawberry Gelato', 'Fresh strawberry', 169, true, '🍨');
    addItem(57, 'Beverages', 'Espresso', 'Italian espresso', 89, true, '☕');

    // 58. Tapas Tavern
    addItem(58, 'Recommended', 'Patatas Bravas', 'Spicy potatoes', 199, true, '🍤');
    addItem(58, 'Tapas', 'Gambas al Ajillo', 'Garlic shrimp', 299, false, '🍤');
    addItem(58, 'Tapas', 'Croquetas', 'Ham croquettes', 219, false, '🍤');
    addItem(58, 'Beverages', 'Rioja Wine', 'Spanish red wine', 349, true, '🍷');

    // 59. Churro Chalet
    addItem(59, 'Recommended', 'Classic Churros', 'Cinnamon sugar churros', 149, true, '🍩');
    addItem(59, 'Churros', 'Chocolate Churros', 'Filled with chocolate', 169, true, '🍩');
    addItem(59, 'Churros', 'Dulce de Leche Churros', 'Caramel-filled', 179, true, '🍩');
    addItem(59, 'Beverages', 'Hot Chocolate', 'Thick Spanish chocolate', 99, true, '☕');

    // 60. Fondue Factory
    addItem(60, 'Recommended', 'Cheese Fondue', 'Swiss cheese fondue', 449, true, '🧀');
    addItem(60, 'Fondue', 'Chocolate Fondue', 'Dark chocolate fondue', 399, true, '🧀');
    addItem(60, 'Fondue', 'Meat Fondue', 'Oil fondue with meats', 549, false, '🧀');
    addItem(60, 'Beverages', 'Swiss Wine', 'White wine', 299, true, '🍷');

    return menus;
}
