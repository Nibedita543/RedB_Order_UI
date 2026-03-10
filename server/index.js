const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, "data", "orders.json");

// Middleware
app.use(cors());
app.use(express.json());

// Helper to read data from file
const readOrders = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading data file:", err);
    return [];
  }
};

// Helper to write data to file
const writeOrders = (data) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 4), "utf8");
    return true;
  } catch (err) {
    console.error("Error writing to data file:", err);
    return false;
  }
};

// ─── GET /api/orders ────────────────────────────────────────────────
app.get("/api/orders", (req, res) => {
  const { search, status, company, domicile } = req.query;
  const orders = readOrders();
  let filtered = [...orders];

  if (search) {
    filtered = filtered.filter((o) => o.id.includes(search));
  }

  if (status) {
    filtered = filtered.filter((o) => o.status === status);
  }

  if (company) {
    filtered = filtered.filter((o) =>
      o.company.toLowerCase().includes(company.toLowerCase())
    );
  }

  if (domicile) {
    filtered = filtered.filter((o) => o.domicile === domicile);
  }

  res.json({ success: true, count: filtered.length, data: filtered });
});

// ─── GET /api/orders/:id ────────────────────────────────────────────
app.get("/api/orders/:id", (req, res) => {
  const orders = readOrders();
  const order = orders.find((o) => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }

  res.json({ success: true, data: order });
});

// ─── POST /api/orders ───────────────────────────────────────────────
app.post("/api/orders", (req, res) => {
  const orders = readOrders();
  const newOrder = {
    id: String(2200000 + orders.length + 1),
    ...req.body,
    orderDate: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
    orderHistory: [
      {
        event: "Order created",
        processedBy: "Customer_Name",
        description: "Order has been placed successfully.",
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      },
    ],
  };

  orders.push(newOrder);
  if (writeOrders(orders)) {
    res.status(201).json({ success: true, data: newOrder });
  } else {
    res.status(500).json({ success: false, message: "Failed to persist data" });
  }
});

// ─── Start server ───────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✓ Orders API running at http://localhost:${PORT}`);
  console.log(`  → GET  /api/orders`);
  console.log(`  → GET  /api/orders/:id`);
  console.log(`  → POST /api/orders`);
});
