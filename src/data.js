const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const heroImage = img("photo-1517248135467-4c7edcad34c4", 1800);
export const aboutImage = img("photo-1414235077428-338989a2e8c0", 900);

export const menuItems = [
  { id: 1, cat: "Starters", name: "Crispy Calamari", price: 9.5, desc: "Golden fried squid with lemon aioli.", image: img("photo-1604909052743-94e838986d24") },
  { id: 2, cat: "Starters", name: "Bruschetta", price: 7.0, desc: "Toasted bread, tomato, basil and olive oil.", image: img("photo-1572695157366-5e585ab2b69f") },
  { id: 3, cat: "Starters", name: "Tomato Soup", price: 6.5, desc: "Creamy roasted tomato soup with herbs.", image: img("photo-1547592166-23ac45744acd") },
  { id: 4, cat: "Mains", name: "Grilled Steak", price: 24.0, desc: "Ribeye with garlic butter and roast vegetables.", image: img("photo-1600891964092-4316c288032e") },
  { id: 5, cat: "Mains", name: "Chicken Alfredo", price: 16.5, desc: "Fettuccine in a rich parmesan cream sauce.", image: img("photo-1645112411341-6c4fd023714a") },
  { id: 6, cat: "Mains", name: "Margherita Pizza", price: 14.0, desc: "Stone baked with mozzarella and fresh basil.", image: img("photo-1574071318508-1cdbab80d002") },
  { id: 7, cat: "Mains", name: "Beef Burger", price: 15.0, desc: "Juicy patty, cheddar, pickles and house sauce.", image: img("photo-1568901346375-23c9450c58cd") },
  { id: 8, cat: "Desserts", name: "Chocolate Lava Cake", price: 8.5, desc: "Warm centre served with vanilla ice cream.", image: img("photo-1624353365286-3f8d62daad51") },
  { id: 9, cat: "Desserts", name: "Cheesecake", price: 8.0, desc: "New York style with berry compote.", image: img("photo-1533134242443-d4fd215305ad") },
  { id: 10, cat: "Drinks", name: "Fresh Lemonade", price: 4.5, desc: "Squeezed daily with a hint of mint.", image: img("photo-1621263764928-df1444c5e859") },
  { id: 11, cat: "Drinks", name: "Iced Coffee", price: 5.0, desc: "Cold brew over ice with a splash of cream.", image: img("photo-1517701604599-bb29b565090c") },
  { id: 12, cat: "Drinks", name: "Mango Smoothie", price: 5.5, desc: "Ripe mango blended with yoghurt.", image: img("photo-1623065422902-30a2d299bbe4") },
];

export const categories = ["All", "Starters", "Mains", "Desserts", "Drinks"];

export const galleryImages = [
  img("photo-1517248135467-4c7edcad34c4"),
  img("photo-1414235077428-338989a2e8c0"),
  img("photo-1555396273-367ea4eb4db5"),
  img("photo-1559339352-11d035aa65de"),
  img("photo-1544025162-d76694265947"),
  img("photo-1550966871-3ed3cdb5ed0c"),
  img("photo-1565299624946-b28f40a0ae38"),
  img("photo-1551218808-94e220e084d2"),
  img("photo-1498654896293-37aacf113fd9"),
];

export const specials = menuItems.filter((m) => [4, 6, 8].includes(m.id));
