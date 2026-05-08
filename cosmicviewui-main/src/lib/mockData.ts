export const revenueData = [
  { month: "Jan", revenue: 12400, orders: 240 },
  { month: "Feb", revenue: 15800, orders: 310 },
  { month: "Mar", revenue: 14200, orders: 280 },
  { month: "Apr", revenue: 19500, orders: 390 },
  { month: "May", revenue: 22300, orders: 445 },
  { month: "Jun", revenue: 26800, orders: 520 },
  { month: "Jul", revenue: 29100, orders: 580 },
  { month: "Aug", revenue: 31500, orders: 615 },
  { month: "Sep", revenue: 28700, orders: 560 },
  { month: "Oct", revenue: 34200, orders: 670 },
  { month: "Nov", revenue: 38900, orders: 745 },
  { month: "Dec", revenue: 42500, orders: 820 },
];

export const categoryData = [
  { name: "Electronics", value: 4200, color: "hsl(217 91% 60%)" },
  { name: "Fashion", value: 3100, color: "hsl(199 89% 65%)" },
  { name: "Home", value: 2400, color: "hsl(252 87% 67%)" },
  { name: "Beauty", value: 1800, color: "hsl(152 76% 50%)" },
  { name: "Sports", value: 1500, color: "hsl(38 92% 60%)" },
];

export const trafficData = [
  { day: "Mon", direct: 240, organic: 380, social: 180 },
  { day: "Tue", direct: 310, organic: 420, social: 220 },
  { day: "Wed", direct: 280, organic: 510, social: 260 },
  { day: "Thu", direct: 360, organic: 480, social: 290 },
  { day: "Fri", direct: 420, organic: 590, social: 340 },
  { day: "Sat", direct: 380, organic: 620, social: 410 },
  { day: "Sun", direct: 340, organic: 540, social: 380 },
];

export type ProductStatus = "in-stock" | "low-stock" | "out-of-stock";
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
  image: string;
}

const productEmojis = ["🎧", "⌚", "📱", "💻", "📷", "🎮", "👟", "🧥", "👜", "🕶️", "💄", "🛋️"];
export const products: Product[] = Array.from({ length: 12 }).map((_, i) => {
  const stock = [42, 8, 0, 120, 15, 3, 64, 0, 95, 12, 27, 5][i];
  const status: ProductStatus = stock === 0 ? "out-of-stock" : stock < 10 ? "low-stock" : "in-stock";
  return {
    id: `PRD-${1000 + i}`,
    name: [
      "Wireless Headphones Pro",
      "Smart Watch Series 9",
      "Phone Case Ultra",
      "MacBook Stand Aluminum",
      "Mirrorless Camera 4K",
      "Gaming Controller Elite",
      "Running Sneakers Air",
      "Winter Down Jacket",
      "Leather Handbag",
      "Polarized Sunglasses",
      "Matte Lipstick Set",
      "Velvet Lounge Sofa",
    ][i],
    category: ["Electronics", "Electronics", "Electronics", "Home", "Electronics", "Electronics", "Sports", "Fashion", "Fashion", "Fashion", "Beauty", "Home"][i],
    price: [249, 399, 39, 89, 1299, 79, 159, 229, 189, 119, 49, 899][i],
    stock,
    status,
    image: productEmojis[i],
  };
});

export type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
export interface Order {
  id: string;
  customer: string;
  date: string;
  total: number;
  status: OrderStatus;
  items: number;
}

export const orders: Order[] = [
  { id: "#ORD-9821", customer: "Sophia Chen", date: "2026-04-28", total: 449, status: "delivered", items: 3 },
  { id: "#ORD-9820", customer: "Marcus Johnson", date: "2026-04-28", total: 1299, status: "shipped", items: 1 },
  { id: "#ORD-9819", customer: "Emma Williams", date: "2026-04-27", total: 89, status: "pending", items: 2 },
  { id: "#ORD-9818", customer: "Liam Rodriguez", date: "2026-04-27", total: 729, status: "delivered", items: 4 },
  { id: "#ORD-9817", customer: "Olivia Park", date: "2026-04-26", total: 159, status: "cancelled", items: 1 },
  { id: "#ORD-9816", customer: "Noah Patel", date: "2026-04-26", total: 2199, status: "shipped", items: 2 },
  { id: "#ORD-9815", customer: "Ava Thompson", date: "2026-04-25", total: 49, status: "delivered", items: 1 },
  { id: "#ORD-9814", customer: "Ethan Garcia", date: "2026-04-25", total: 599, status: "pending", items: 3 },
  { id: "#ORD-9813", customer: "Mia Anderson", date: "2026-04-24", total: 119, status: "delivered", items: 1 },
  { id: "#ORD-9812", customer: "Lucas Martin", date: "2026-04-24", total: 879, status: "shipped", items: 2 },
];

export interface Customer {
  id: string;
  name: string;
  email: string;
  orders: number;
  spent: number;
  joined: string;
  status: "active" | "inactive";
  avatar: string;
}

export const customers: Customer[] = [
  { id: "1", name: "Sophia Chen", email: "sophia.chen@mail.com", orders: 24, spent: 4820, joined: "2024-08-12", status: "active", avatar: "SC" },
  { id: "2", name: "Marcus Johnson", email: "m.johnson@mail.com", orders: 18, spent: 6240, joined: "2024-11-03", status: "active", avatar: "MJ" },
  { id: "3", name: "Emma Williams", email: "emma.w@mail.com", orders: 12, spent: 1980, joined: "2025-01-22", status: "active", avatar: "EW" },
  { id: "4", name: "Liam Rodriguez", email: "liam.r@mail.com", orders: 31, spent: 8910, joined: "2024-05-18", status: "active", avatar: "LR" },
  { id: "5", name: "Olivia Park", email: "olivia.park@mail.com", orders: 4, spent: 320, joined: "2025-09-09", status: "inactive", avatar: "OP" },
  { id: "6", name: "Noah Patel", email: "noah.patel@mail.com", orders: 22, spent: 7150, joined: "2024-09-30", status: "active", avatar: "NP" },
  { id: "7", name: "Ava Thompson", email: "ava.t@mail.com", orders: 9, spent: 1240, joined: "2025-03-14", status: "active", avatar: "AT" },
  { id: "8", name: "Ethan Garcia", email: "ethan.g@mail.com", orders: 15, spent: 3470, joined: "2024-12-01", status: "active", avatar: "EG" },
];

export const performanceData = [
  { metric: "Conversion", value: 4.8, target: 5 },
  { metric: "Retention", value: 68, target: 70 },
  { metric: "AOV", value: 142, target: 150 },
  { metric: "Refund", value: 2.1, target: 3 },
  { metric: "NPS", value: 72, target: 70 },
];
