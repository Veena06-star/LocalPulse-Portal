const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(cors());
app.use(express.json());

const initialData = {
  users: [
    { username: "vendor", password: "1234", role: "vendor", displayName: "LocalPulse Vendor Admin" }
  ],
  shops: [
    {
      id: "shop-1",
      name: "Bean Brew Roasters",
      category: "Cafes & Dining",
      locality: "Bannerughatta Road",
      status: "Open Now",
      hours: "08:00 AM - 10:30 PM",
      phone: "+91 98450 11223",
      offerTitle: "20% Off Combos & Beverages",
      discount: 20,
      validUntil: "31 Dec 2026",
      claims: 18,
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",
      products: [
        {
          id: "p-101",
          name: "Filter Kaapi Flask",
          price: 140,
          inStock: true,
          tag: "Bestseller",
          image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80"
        },
        {
          id: "p-102",
          name: "Cold Brew Hazelnut",
          price: 190,
          inStock: true,
          tag: "Popular",
          image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80"
        },
        {
          id: "p-103",
          name: "Masala Paneer Puff",
          price: 95,
          inStock: true,
          tag: "Fresh Batch",
          image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400&q=80"
        }
      ],
      reviews: [
        { id: "r-1", author: "Ananya R.", rating: 5, comment: "Fresh filter coffee and super quick pickup.", date: "15 Dec 2026" }
      ]
    },
    {
      id: "shop-2",
      name: "Urban Fit Studio",
      category: "Fitness & Wellness",
      locality: "Jayanagar",
      status: "Open Now",
      hours: "06:00 AM - 09:30 PM",
      phone: "+91 98451 22334",
      offerTitle: "50% Off Monthly Trial Pass",
      discount: 50,
      validUntil: "15 Jan 2027",
      claims: 12,
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
      products: [
        {
          id: "p-201",
          name: "7-Day Strength & Cardio Pass",
          price: 699,
          inStock: true,
          tag: "New Offer",
          image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80"
        },
        {
          id: "p-202",
          name: "Morning Yoga Batch (1 Month)",
          price: 1499,
          inStock: true,
          tag: "Limited Seats",
          image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80"
        }
      ],
      reviews: [
        { id: "r-2", author: "Karthik M.", rating: 4, comment: "Clean equipment and helpful morning trainers.", date: "12 Dec 2026" }
      ]
    },
    {
      id: "shop-3",
      name: "StyleHub Handlooms",
      category: "Retail",
      locality: "Koramangala",
      status: "Closing Soon",
      hours: "10:30 AM - 09:00 PM",
      phone: "+91 98452 33445",
      offerTitle: "Flat 30% Off Festive & Daily Wear",
      discount: 30,
      validUntil: "10 Jan 2027",
      claims: 24,
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
      products: [
        {
          id: "p-301",
          name: "Handwoven Cotton Kurti",
          price: 1150,
          inStock: true,
          tag: "30% Off",
          image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80"
        },
        {
          id: "p-302",
          name: "Linen Everyday Shirt",
          price: 1390,
          inStock: true,
          tag: "Trending",
          image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80"
        }
      ],
      reviews: []
    },
    {
      id: "shop-4",
      name: "QuickFix Laptop & Mobile Care",
      category: "Services",
      locality: "Indiranagar",
      status: "Open Now",
      hours: "09:30 AM - 08:30 PM",
      phone: "+91 98453 44556",
      offerTitle: "15% Off Diagnostics & Servicing",
      discount: 15,
      validUntil: "31 Dec 2026",
      claims: 10,
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80",
      products: [
        {
          id: "p-401",
          name: "Laptop Thermal Paste & Fan Clean",
          price: 799,
          inStock: true,
          tag: "Same Day",
          image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&q=80"
        },
        {
          id: "p-402",
          name: "SSD Health & OS Tune-Up",
          price: 899,
          inStock: true,
          tag: "Warranty",
          image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80"
        }
      ],
      reviews: []
    },
    {
      id: "shop-5",
      name: "Malgudi Organic Provisions",
      category: "Groceries & Essentials",
      locality: "Malleshwaram",
      status: "Open Now",
      hours: "07:30 AM - 09:30 PM",
      phone: "+91 98454 55667",
      offerTitle: "15% Off Cold-Pressed Oils & Millets",
      discount: 15,
      validUntil: "20 Jan 2027",
      claims: 16,
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80",
      products: [
        {
          id: "p-501",
          name: "Wood-Pressed Groundnut Oil (1L)",
          price: 320,
          inStock: true,
          tag: "Farm Fresh",
          image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80"
        },
        {
          id: "p-502",
          name: "Wild Forest Honey (500g)",
          price: 410,
          inStock: true,
          tag: "Pure",
          image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80"
        }
      ],
      reviews: []
    },
    {
      id: "shop-6",
      name: "Chapter One Book & Stationery",
      category: "Books & Stationery",
      locality: "HSR Layout",
      status: "Closed",
      hours: "10:00 AM - 08:00 PM",
      phone: "+91 98455 66778",
      offerTitle: "25% Off Exam Prep & Art Kits",
      discount: 25,
      validUntil: "25 Jan 2027",
      claims: 9,
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80",
      products: [
        {
          id: "p-601",
          name: "Hardbound Dotted Lab Notebook",
          price: 220,
          inStock: true,
          tag: "Student Pick",
          image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80"
        },
        {
          id: "p-602",
          name: "Fine Liner Sketch Pen Set (12 pcs)",
          price: 350,
          inStock: true,
          tag: "25% Off",
          image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&q=80"
        }
      ],
      reviews: []
    }
  ],
  vouchers: [
    {
      id: "v-seed-1",
      shopId: "shop-1",
      shopName: "Bean Brew Roasters",
      item: "Filter Kaapi Flask",
      discount: 20,
      voucherCode: "LP-A8K2M9",
      status: "Redeemed",
      claimedAt: "2026-12-16T10:15:00.000Z"
    }
  ]
};

function readStore() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  if (!data.users) data.users = initialData.users;
  if (!data.vouchers) data.vouchers = [];
  return data;
}

function writeStore(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "LocalPulse Full-Stack API" });
});

// Vendor Login
app.post("/api/login", (req, res) => {
  const { username, password } = req.body || {};
  const store = readStore();
  const user = store.users.find((u) => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ error: "Invalid username or password. Try vendor / 1234" });
  }
  res.json({ username: user.username, role: user.role, displayName: user.displayName });
});

// Get Shops (with filters + average rating)
app.get("/api/shops", (req, res) => {
  const { locality, category, status, search } = req.query;
  const store = readStore();
  let list = store.shops.map((s) => {
    const reviews = s.reviews || [];
    const avgRating = reviews.length
      ? Number((reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length).toFixed(1))
      : 0;
    return { ...s, reviews, avgRating };
  });

  if (locality && locality !== "All") list = list.filter((s) => s.locality === locality);
  if (category && category !== "All") list = list.filter((s) => s.category === category);
  if (status && status !== "All") list = list.filter((s) => s.status === status);
  if (search && search.trim() !== "") {
    const q = search.toLowerCase();
    list = list.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.offerTitle.toLowerCase().includes(q) ||
        s.locality.toLowerCase().includes(q) ||
        s.products.some((p) => p.name.toLowerCase().includes(q))
    );
  }

  res.json(list);
});

// Update Shop Live Status
app.patch("/api/shops/:id/status", (req, res) => {
  const { status } = req.body;
  const allowed = ["Open Now", "Closing Soon", "Closed"];
  if (!allowed.includes(status)) return res.status(400).json({ error: "Invalid status." });

  const store = readStore();
  const shop = store.shops.find((s) => s.id === req.params.id);
  if (!shop) return res.status(404).json({ error: "Shop not found." });

  shop.status = status;
  writeStore(store);
  res.json(shop);
});

// Add New Shop
app.post("/api/shops", (req, res) => {
  const {
    name, category, locality, status, hours, phone,
    offerTitle, discount, validUntil, image,
    productName, productPrice, productImage
  } = req.body;

  if (!name || !category || !locality || !offerTitle || !discount || !productName || !productPrice) {
    return res.status(400).json({ error: "Please fill all required shop and product details." });
  }

  const store = readStore();
  const newShop = {
    id: "shop-" + Date.now(),
    name: String(name).trim(),
    category: String(category).trim(),
    locality: String(locality).trim(),
    status: status || "Open Now",
    hours: hours && hours.trim() ? hours.trim() : "09:00 AM - 09:00 PM",
    phone: phone && phone.trim() ? phone.trim() : "+91 98450 00000",
    offerTitle: String(offerTitle).trim(),
    discount: Number(discount),
    validUntil: validUntil && validUntil.trim() ? validUntil.trim() : "31 Dec 2026",
    claims: 0,
    image: image && image.trim()
      ? image.trim()
      : "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
    products: [
      {
        id: "prod-" + Date.now(),
        name: String(productName).trim(),
        price: Number(productPrice),
        inStock: true,
        tag: "Featured",
        image: productImage && productImage.trim()
          ? productImage.trim()
          : "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80"
      }
    ],
    reviews: []
  };

  store.shops.unshift(newShop);
  writeStore(store);
  res.status(201).json(newShop);
});

// Add Product to Existing Shop
app.post("/api/shops/:id/products", (req, res) => {
  const { name, price, inStock, tag, image } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ error: "Product name and price are required." });
  }

  const store = readStore();
  const shop = store.shops.find((s) => s.id === req.params.id);
  if (!shop) return res.status(404).json({ error: "Shop not found." });

  shop.products.push({
    id: "prod-" + Date.now(),
    name: String(name).trim(),
    price: Number(price),
    inStock: inStock !== undefined ? Boolean(inStock) : true,
    tag: tag && tag.trim() ? tag.trim() : "New",
    image: image && image.trim()
      ? image.trim()
      : "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80"
  });

  writeStore(store);
  res.status(201).json(shop);
});

// Toggle Product Stock Status
app.patch("/api/shops/:id/products/:prodId/stock", (req, res) => {
  const store = readStore();
  const shop = store.shops.find((s) => s.id === req.params.id);
  if (!shop) return res.status(404).json({ error: "Shop not found." });

  const prod = shop.products.find((p) => p.id === req.params.prodId);
  if (!prod) return res.status(404).json({ error: "Product not found." });

  prod.inStock = !prod.inStock;
  writeStore(store);
  res.json(prod);
});

// Delete a Product
app.delete("/api/shops/:id/products/:prodId", (req, res) => {
  const store = readStore();
  const shop = store.shops.find((s) => s.id === req.params.id);
  if (!shop) return res.status(404).json({ error: "Shop not found." });

  shop.products = shop.products.filter((p) => p.id !== req.params.prodId);
  writeStore(store);
  res.json({ deleted: true });
});

// Add Customer Review
app.post("/api/shops/:id/reviews", (req, res) => {
  const { author, rating, comment } = req.body;
  if (!author || !rating || !comment) {
    return res.status(400).json({ error: "Name, rating, and comment are required." });
  }

  const store = readStore();
  const shop = store.shops.find((s) => s.id === req.params.id);
  if (!shop) return res.status(404).json({ error: "Shop not found." });

  if (!shop.reviews) shop.reviews = [];
  const newReview = {
    id: "rev-" + Date.now(),
    author: String(author).trim(),
    rating: Math.max(1, Math.min(5, Number(rating))),
    comment: String(comment).trim(),
    date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
  };

  shop.reviews.unshift(newReview);
  writeStore(store);
  res.status(201).json(newReview);
});

// Claim a QR Voucher
app.post("/api/shops/:id/claim", (req, res) => {
  const { productName } = req.body || {};
  const store = readStore();
  const shop = store.shops.find((s) => s.id === req.params.id);
  if (!shop) return res.status(404).json({ error: "Shop not found." });

  shop.claims = (Number(shop.claims) || 0) + 1;
  const voucherCode = "LP-" + Math.random().toString(36).substring(2, 8).toUpperCase();

  const voucher = {
    id: "v-" + Date.now(),
    shopId: shop.id,
    shopName: shop.name,
    item: productName || shop.offerTitle,
    discount: shop.discount,
    voucherCode,
    status: "Active",
    claimedAt: new Date().toISOString()
  };

  store.vouchers.unshift(voucher);
  writeStore(store);
  res.json({ shop, voucherCode, voucher });
});

// Get All Claimed Vouchers
app.get("/api/vouchers", (req, res) => {
  const store = readStore();
  res.json(store.vouchers || []);
});

// Mark Voucher as Redeemed
app.patch("/api/vouchers/:id/redeem", (req, res) => {
  const store = readStore();
  const voucher = (store.vouchers || []).find((v) => v.id === req.params.id);
  if (!voucher) return res.status(404).json({ error: "Voucher not found." });

  voucher.status = voucher.status === "Redeemed" ? "Active" : "Redeemed";
  writeStore(store);
  res.json(voucher);
});

// Market Analytics Summary
app.get("/api/analytics", (req, res) => {
  const store = readStore();
  const totalShops = store.shops.length;
  const openShops = store.shops.filter((s) => s.status === "Open Now").length;
  const totalProducts = store.shops.reduce((sum, s) => sum + (s.products ? s.products.length : 0), 0);
  const totalClaims = store.shops.reduce((sum, s) => sum + (Number(s.claims) || 0), 0);
  const redeemedVouchers = (store.vouchers || []).filter((v) => v.status === "Redeemed").length;

  const claimsByCategory = {};
  const shopsByLocality = {};
  store.shops.forEach((s) => {
    claimsByCategory[s.category] = (claimsByCategory[s.category] || 0) + (Number(s.claims) || 0);
    shopsByLocality[s.locality] = (shopsByLocality[s.locality] || 0) + 1;
  });

  res.json({
    totalShops,
    openShops,
    totalProducts,
    totalClaims,
    redeemedVouchers,
    claimsByCategory,
    shopsByLocality
  });
});

app.listen(PORT, () => {
  readStore();
  console.log(`LocalPulse Full-Stack Server running on http://localhost:${PORT}`);
});