import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("cars.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS cars (
    id TEXT PRIMARY KEY,
    name TEXT,
    type TEXT,
    image TEXT,
    features TEXT,
    description TEXT
  )
`);

const defaultCars = [
  {
    id: '1',
    name: "Tesla Model S Plaid",
    type: "Electric",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800",
    features: JSON.stringify(["Autopilot", "Ludicrous Mode", "Premium Sound"]),
    description: "Experience the future of driving with unmatched acceleration and cutting-edge technology."
  },
  {
    id: '2',
    name: "Porsche 911 Carrera",
    type: "Luxury",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800",
    features: JSON.stringify(["Sport Chrono", "PDK Transmission", "Active Aero"]),
    description: "The definitive sports car. Precision engineering meets timeless design."
  },
  {
    id: '3',
    name: "Range Rover Sport",
    type: "SUV",
    image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=800",
    features: JSON.stringify(["All-Wheel Drive", "Air Suspension", "Panoramic Roof"]),
    description: "Luxury that knows no bounds. Perfect for both city streets and rugged trails."
  },
  {
    id: '4',
    name: "BMW M4 Competition",
    type: "Sports",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800",
    features: JSON.stringify(["M xDrive", "Carbon Bucket Seats", "Drift Analyzer"]),
    description: "Aggressive styling and raw power. A driver's car in every sense."
  },
  {
    id: '5',
    name: "Mercedes-Benz G-Wagon",
    type: "Luxury SUV",
    image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800",
    features: JSON.stringify(["Triple Diff Locks", "V8 Biturbo", "Burmester Audio"]),
    description: "The ultimate status symbol. Iconic design with unparalleled presence."
  },
  {
    id: '6',
    name: "Audi R8 V10",
    type: "Supercar",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800",
    features: JSON.stringify(["Quattro", "Virtual Cockpit", "Laser Lights"]),
    description: "A daily-drivable supercar. The roar of the V10 is pure symphony."
  }
];

const countResult = db.prepare("SELECT count(*) as count FROM cars").get() as { count: number };
if (countResult.count === 0) {
  const insert = db.prepare("INSERT INTO cars (id, name, type, image, features, description) VALUES (?, ?, ?, ?, ?, ?)");
  for (const car of defaultCars) {
    insert.run(car.id, car.name, car.type, car.image, car.features, car.description);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // API Routes
  app.get("/api/cars", (req, res) => {
    try {
      const cars = db.prepare("SELECT * FROM cars").all();
      res.json(cars.map((c: any) => ({ ...c, features: JSON.parse(c.features) })));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cars" });
    }
  });

  app.post("/api/cars", (req, res) => {
    try {
      const { id, name, type, image, features, description } = req.body;
      db.prepare("INSERT OR REPLACE INTO cars (id, name, type, image, features, description) VALUES (?, ?, ?, ?, ?, ?)")
        .run(id, name, type, image, JSON.stringify(features), description);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to save car" });
    }
  });

  app.delete("/api/cars/:id", (req, res) => {
    try {
      db.prepare("DELETE FROM cars WHERE id = ?").run(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete car" });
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
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
