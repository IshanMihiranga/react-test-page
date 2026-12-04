const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;

// Sellers (shops) on the LORA marketplace
export const vendors = [
  { id: "urban-nest", name: "Urban Nest" },
  { id: "techhive", name: "TechHive" },
  { id: "styleloft", name: "StyleLoft" },
  { id: "island-mart", name: "Island Mart" },
];

export const categories = [
  { id: "electronics", name: "Electronics", image: unsplash("photo-1498049794561-7780e7231661") },
  { id: "fashion", name: "Fashion", image: unsplash("photo-1445205170230-053b83016050") },
  { id: "home", name: "Home & Living", image: unsplash("photo-1555041469-a586c61ea9bc") },
  { id: "beauty", name: "Beauty", image: unsplash("photo-1596462502278-27bfdc403348") },
  { id: "sports", name: "Sports", image: unsplash("photo-1517836357463-d25dfeac3438") },
  { id: "watches", name: "Watches", image: unsplash("photo-1523275335684-37898b6baf30") },
  { id: "shoes", name: "Shoes", image: unsplash("photo-1542291026-7eec264c27ff") },
  { id: "gaming", name: "Gaming", image: unsplash("photo-1606144042614-b2417e99c4e3") },
];

const base = [
  { name: "Wireless Noise-Cancelling Headphones", category: "electronics", price: 18990, img: "photo-1505740420928-5e560c06d30e" },
  { name: "Classic Minimal Wrist Watch", category: "watches", price: 12450, img: "photo-1523275335684-37898b6baf30" },
  { name: "Lightweight Running Sneakers", category: "shoes", price: 9800, img: "photo-1542291026-7eec264c27ff" },
  { name: "Retro Instant Film Camera", category: "electronics", price: 24500, img: "photo-1526170375885-4d8ecf77b99f" },
  { name: "Polarized Sunglasses", category: "fashion", price: 3450, img: "photo-1572635196237-14b3f281503f" },
  { name: "Smartphone 128GB", category: "electronics", price: 64900, img: "photo-1511707171634-5f897ff02aa9" },
  { name: "Ultra-Thin Laptop 14\"", category: "electronics", price: 189000, img: "photo-1496181133206-80ce9b88a853" },
  { name: "Eau de Parfum 100ml", category: "beauty", price: 7600, img: "photo-1541643600914-78b084683601" },
  { name: "Everyday Travel Backpack", category: "fashion", price: 5650, img: "photo-1553062407-98eeb64c6a62" },
  { name: "Fitness Smart Watch", category: "watches", price: 15800, img: "photo-1546868871-7041f2a55e12" },
  { name: "Portable Bluetooth Speaker", category: "electronics", price: 8900, img: "photo-1608043152269-423dbba4e7e1" },
  { name: "Mid-Century Lounge Chair", category: "home", price: 42000, img: "photo-1567538096630-e0c55bd6374c" },
  { name: "Daily Skincare Essentials Set", category: "beauty", price: 4990, img: "photo-1556228578-8c89e6adf883" },
  { name: "Wireless Game Controller", category: "gaming", price: 11200, img: "photo-1606144042614-b2417e99c4e3" },
  { name: "Non-Slip Yoga Mat", category: "sports", price: 2890, img: "photo-1601925260368-ae2f83cf8b7f" },
  { name: "Vintage Denim Jacket", category: "fashion", price: 6750, img: "photo-1551537482-f2075a1d41f2" },
];

const variants = [
  { suffix: "", mult: 1 },
  { suffix: " Pro", mult: 1.25 },
  { suffix: " Lite", mult: 0.8 },
];
const sellerIds = vendors.map((v) => v.id);

export const products = Array.from({ length: base.length * variants.length }, (_, i) => {
  const b = base[i % base.length];
  const round = Math.floor(i / base.length);
  const v = variants[round];
  const price = Math.round((b.price * v.mult) / 10) * 10;
  const discount = [0, 10, 15, 20, 25][(i * 7) % 5];
  return {
    id: 1001 + i,
    name: b.name + v.suffix,
    category: b.category,
    vendor: sellerIds[(i + round) % sellerIds.length],
    image: unsplash(b.img),
    price: discount ? Math.round((price * (100 - discount)) / 1000) * 10 : price,
    oldPrice: discount ? price : null,
    discount,
  };
});

export const formatPrice = (n) => `Rs. ${n.toLocaleString("en-US")}`;
