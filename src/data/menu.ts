export type MenuItem = {
  name: string;
  price: string;
  description?: string;
  isBestSeller?: boolean;
};

export type MenuCategory = {
  category: string;
  items: MenuItem[];
};

export const menuData: MenuCategory[] = [
  {
    category: "Dal / Rice / Main",
    items: [
      { name: "Dal Tadka", price: "120" },
      { name: "Dal Fry", price: "100" },
      { name: "Dal Makhani", price: "150", isBestSeller: true },
      { name: "Rajasthani Kadhi", price: "110" },
      { name: "Steam Rice", price: "100" },
      { name: "Jeera Rice", price: "110" },
      { name: "Veg Pulao", price: "140" },
      { name: "Veg Biryani", price: "160" },
      { name: "Paneer Biryani", price: "199", isBestSeller: true },
    ],
  },
  {
    category: "Roti / Bread",
    items: [
      { name: "Fulka Roti", price: "10" },
      { name: "Tandoori Roti", price: "25" },
      { name: "Tandoori Butter Roti", price: "35" },
      { name: "Butter Naan", price: "50" },
      { name: "Garlic Naan", price: "60" },
      { name: "Plain Naan", price: "40" },
      { name: "Roti Basket", price: "160", isBestSeller: true },
      { name: "Khoba Roti", price: "99" },
      { name: "Bhakari", price: "30" },
    ],
  },
  {
    category: "Paratha",
    items: [
      { name: "Ramdev Shahi Paratha", price: "150", isBestSeller: true },
      { name: "Aloo Paratha", price: "90" },
      { name: "Aloo Cheese Paratha", price: "120" },
      { name: "Gobhi Paratha", price: "100" },
      { name: "Paneer Paratha", price: "120" },
      { name: "Paneer Cheese Paratha", price: "150" },
      { name: "Methi Paratha", price: "100" },
      { name: "Onion Paratha", price: "100" },
      { name: "Onion Cheese Paratha", price: "120" },
      { name: "Cheese Paratha", price: "120" },
      { name: "Rice Paratha", price: "120" },
      { name: "Lassa Paratha", price: "130" },
    ],
  },
  {
    category: "Salad",
    items: [
      { name: "Ramdev Special Salad", price: "70", isBestSeller: true },
      { name: "Green Salad", price: "60" },
      { name: "Veg Mix Salad", price: "60" },
      { name: "Fruit Salad", price: "80" },
    ],
  },
  {
    category: "Raita / Drinks",
    items: [
      { name: "Ramdev Special Raita", price: "80" },
      { name: "Boondi Raita", price: "70" },
      { name: "Mint Raita", price: "50" },
      { name: "Buttermilk", price: "20" },
      { name: "Masala Buttermilk", price: "25", isBestSeller: true },
      { name: "Solkadi", price: "30" },
    ],
  },
  {
    category: "Beverages",
    items: [
      { name: "Thums Up", price: "20 / 40" },
      { name: "Pepsi", price: "20 / 40" },
      { name: "Mirinda", price: "20 / 40" },
      { name: "Coke", price: "20 / 40" },
      { name: "Sprite", price: "20 / 40" },
      { name: "7 Up", price: "20 / 40" },
      { name: "Maaza", price: "20 / 40" },
      { name: "Water", price: "10 / 20" },
    ],
  },
  {
    category: "Ice Cream / Lassi",
    items: [
      { name: "Vanilla", price: "70" },
      { name: "Butter Scotch", price: "80" },
      { name: "Chocolate", price: "80" },
      { name: "Strawberry", price: "80" },
      { name: "Regular Lassi", price: "50" },
      { name: "Mango Lassi", price: "60", isBestSeller: true },
    ],
  },
  {
    category: "Paneer Special",
    items: [
      { name: "Special Ramdev Dish", price: "199", isBestSeller: true },
      { name: "Paneer Tikka Masala", price: "190" },
      { name: "Paneer Butter Masala", price: "199", isBestSeller: true },
      { name: "Paneer Masala", price: "160" },
      { name: "Paneer Bhurji", price: "190" },
      { name: "Tawa Paneer", price: "190" },
      { name: "Paneer Kadai", price: "190" },
      { name: "Paneer Handi", price: "199" },
      { name: "Palak Paneer", price: "190" },
      { name: "Shahi Paneer", price: "190" },
      { name: "Paneer Pasanda", price: "199" },
      { name: "Mutter Paneer", price: "190" },
      { name: "Paneer Jaipuri", price: "190" },
      { name: "Paneer Chatpata", price: "190" },
      { name: "Paneer Angara", price: "249" },
      { name: "Paneer Tupani", price: "250" },
      { name: "Paneer Patiala", price: "199" },
      { name: "Kaju Curry", price: "190" },
      { name: "Kaju Paneer", price: "199" },
      { name: "Kaju Butter Masala", price: "199" },
    ],
  },
];
