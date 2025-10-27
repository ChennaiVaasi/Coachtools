import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import { writeFile, unlink, mkdir } from "fs/promises";
import path from "path";
import { insertDatabaseSchema } from "@shared/schema";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/databases", async (req, res) => {
    try {
      const databases = await storage.getAllDatabases();
      res.json(databases);
    } catch (error) {
      console.error("Error fetching databases:", error);
      res.status(500).json({ error: "Failed to fetch databases" });
    }
  });

  app.get("/api/databases/:id", async (req, res) => {
    try {
      const database = await storage.getDatabase(req.params.id);
      if (!database) {
        return res.status(404).json({ error: "Database not found" });
      }
      
      const updatedDatabase = await storage.updateDatabase(req.params.id, {
        lastAccessed: new Date(),
      });
      
      res.json(updatedDatabase || database);
    } catch (error) {
      console.error("Error fetching database:", error);
      res.status(500).json({ error: "Failed to fetch database" });
    }
  });

  app.post("/api/databases/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const file = req.file;
      const privateDir = process.env.PRIVATE_OBJECT_DIR;
      
      if (!privateDir) {
        console.error("PRIVATE_OBJECT_DIR environment variable is not set");
        return res.status(500).json({ error: "Storage configuration error" });
      }

      await mkdir(privateDir, { recursive: true });

      const filename = `${Date.now()}-${file.originalname}`;
      const filePath = path.join(privateDir, filename);

      await writeFile(filePath, file.buffer);

      const databaseData = {
        name: req.body.name || file.originalname.replace(".pgn", ""),
        filename: file.originalname,
        filePath: filePath,
        fileSize: file.size,
        totalGames: null,
        lastAccessed: null,
      };

      const validated = insertDatabaseSchema.parse(databaseData);
      const database = await storage.createDatabase(validated);

      res.json(database);
    } catch (error) {
      console.error("Error uploading database:", error);
      res.status(500).json({ error: "Failed to upload database" });
    }
  });

  app.delete("/api/databases/:id", async (req, res) => {
    try {
      const database = await storage.getDatabase(req.params.id);
      if (!database) {
        return res.status(404).json({ error: "Database not found" });
      }

      try {
        await unlink(database.filePath);
      } catch (error) {
        console.error("Error deleting file:", error);
      }

      const success = await storage.deleteDatabase(req.params.id);
      if (success) {
        res.json({ success: true });
      } else {
        res.status(500).json({ error: "Failed to delete database" });
      }
    } catch (error) {
      console.error("Error deleting database:", error);
      res.status(500).json({ error: "Failed to delete database" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
