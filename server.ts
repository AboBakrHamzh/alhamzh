import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import fs from "fs";

// Initialize SQLite Database
const dbPath = path.resolve(process.cwd(), "shop.db");
const db = new Database(dbPath);

// Create WooCommerce style tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS wp_posts (
    ID INTEGER PRIMARY KEY AUTOINCREMENT,
    post_title TEXT,
    post_status TEXT,
    post_type TEXT
  );

  CREATE TABLE IF NOT EXISTS wp_postmeta (
    meta_id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER,
    meta_key TEXT,
    meta_value TEXT
  );
`);

// Check if we need to seed
const count: any = db.prepare('SELECT COUNT(*) as count FROM wp_posts WHERE post_type = ?').get('product');

if (count.count === 0) {
  console.log("Seeding mock WooCommerce database...");
  const insertPost = db.prepare('INSERT INTO wp_posts (post_title, post_status, post_type) VALUES (?, ?, ?)');
  const insertMeta = db.prepare('INSERT INTO wp_postmeta (post_id, meta_key, meta_value) VALUES (?, ?, ?)');
  
  const seedProducts = [
    { name: 'Summer Cotton T-Shirt', price: '25.00', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop', colors: '["#FFFFFF", "#000000", "#FF0000"]' },
    { name: 'Classic Denim Jacket', price: '89.00', image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&h=500&fit=crop', colors: '["#1E3A8A", "#000000"]' },
    { name: 'Minimalist Sneakers', price: '120.00', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&h=500&fit=crop', colors: '["#FFFFFF", "#F3F4F6"]' },
    { name: 'Pleated Midi Skirt', price: '45.00', image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500&h=500&fit=crop', colors: '["#111827", "#9CA3AF", "#FCD34D"]' },
    { name: 'Leather Crossbody Bag', price: '65.00', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=500&fit=crop', colors: '["#78350F", "#000000"]' },
    { name: 'Wool Blend Coat', price: '150.00', image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=500&h=500&fit=crop', colors: '["#4B5563", "#000000", "#991B1B"]' },
    { name: 'Silk Sleepwear Set', price: '55.00', image: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=500&h=500&fit=crop', colors: '["#FDF2F8", "#000000"]' },
    { name: 'Polarized Sunglasses', price: '30.00', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop', colors: '["#000000", "#78350F"]' }
  ];

  const transaction = db.transaction((products) => {
    for (const p of products) {
      const info = insertPost.run(p.name, 'publish', 'product');
      const postId = info.lastInsertRowid;
      insertMeta.run(postId, '_price', p.price);
      insertMeta.run(postId, '_thumbnail_url', p.image);
      insertMeta.run(postId, '_colors', p.colors);
    }
  });

  transaction(seedProducts);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Mock WooCommerce API
  app.get("/api/wc/v3/products", (req, res) => {
    try {
      const productsQuery = db.prepare(`
        SELECT p.ID as id, p.post_title as name, 
               (SELECT meta_value FROM wp_postmeta WHERE post_id = p.ID AND meta_key = '_price') as price,
               (SELECT meta_value FROM wp_postmeta WHERE post_id = p.ID AND meta_key = '_thumbnail_url') as image,
               (SELECT meta_value FROM wp_postmeta WHERE post_id = p.ID AND meta_key = '_colors') as colors
        FROM wp_posts p
        WHERE p.post_type = 'product' AND p.post_status = 'publish'
      `).all();

      res.json(productsQuery);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
