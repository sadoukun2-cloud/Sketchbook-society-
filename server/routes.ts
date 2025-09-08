import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMangaSchema, insertChapterSchema } from "@shared/schema";
import multer from 'multer';

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB per file
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all manga
  app.get("/api/manga", async (req, res) => {
    try {
      const mangaList = await storage.getAllManga();
      res.json(mangaList);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch manga" });
    }
  });

  // Get specific manga by title
  app.get("/api/manga/:title", async (req, res) => {
    try {
      const { title } = req.params;
      const manga = await storage.getMangaByTitle(decodeURIComponent(title));
      
      if (!manga) {
        return res.status(404).json({ message: "Manga not found" });
      }
      
      res.json(manga);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch manga" });
    }
  });

  // Get chapter images
  app.get("/api/manga/:title/:chapter", async (req, res) => {
    try {
      const { title, chapter } = req.params;
      const chapterNumber = parseInt(chapter);
      
      if (isNaN(chapterNumber)) {
        return res.status(400).json({ message: "Invalid chapter number" });
      }
      
      const images = await storage.getMangaImages(decodeURIComponent(title), chapterNumber);
      
      res.json({
        title: decodeURIComponent(title),
        chapterNumber,
        images,
        totalPages: images.length,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chapter" });
    }
  });

  // Create new manga
  app.post("/api/manga", async (req, res) => {
    try {
      const validatedData = insertMangaSchema.parse(req.body);
      const manga = await storage.createManga(validatedData);
      res.status(201).json(manga);
    } catch (error) {
      res.status(400).json({ message: "Invalid manga data" });
    }
  });

  // Upload chapter images
  app.post("/api/manga/:title/upload", upload.array('images', 50), async (req, res) => {
    try {
      const { title } = req.params;
      const { chapterNumber } = req.body;
      const files = req.files as Express.Multer.File[];
      
      if (!files || files.length === 0) {
        return res.status(400).json({ message: "No images provided" });
      }
      
      if (!chapterNumber) {
        return res.status(400).json({ message: "Chapter number is required" });
      }
      
      const chapter = parseInt(chapterNumber);
      if (isNaN(chapter)) {
        return res.status(400).json({ message: "Invalid chapter number" });
      }
      
      // Check if manga exists, create if it doesn't
      let manga = await storage.getMangaByTitle(decodeURIComponent(title));
      if (!manga) {
        manga = await storage.createManga({
          title: decodeURIComponent(title),
          description: `Manga: ${decodeURIComponent(title)}`,
          totalChapters: 1,
        });
      }
      
      // Save images
      const imagePaths = await storage.saveMangaImages(decodeURIComponent(title), chapter, files);
      
      // Create or update chapter
      let chapterData = await storage.getChapter(manga.id, chapter);
      if (!chapterData) {
        chapterData = await storage.createChapter({
          mangaId: manga.id,
          chapterNumber: chapter,
          title: `Chapter ${chapter}`,
          images: imagePaths,
        });
      } else {
        chapterData = await storage.updateChapter(chapterData.id, {
          images: imagePaths,
        });
      }
      
      // Update manga total chapters
      const maxChapter = Math.max(manga.totalChapters, chapter);
      await storage.updateManga(manga.id, { totalChapters: maxChapter });
      
      res.status(201).json({
        message: "Chapter uploaded successfully",
        chapter: chapterData,
        imageCount: imagePaths.length,
      });
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ message: "Failed to upload chapter" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
