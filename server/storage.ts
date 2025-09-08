import { type User, type InsertUser, type Manga, type InsertManga, type Chapter, type InsertChapter } from "@shared/schema";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Manga operations
  getAllManga(): Promise<Manga[]>;
  getManga(id: string): Promise<Manga | undefined>;
  getMangaByTitle(title: string): Promise<Manga | undefined>;
  createManga(manga: InsertManga): Promise<Manga>;
  updateManga(id: string, updates: Partial<InsertManga>): Promise<Manga | undefined>;
  deleteManga(id: string): Promise<boolean>;
  
  // Chapter operations
  getChaptersByMangaId(mangaId: string): Promise<Chapter[]>;
  getChapter(mangaId: string, chapterNumber: number): Promise<Chapter | undefined>;
  createChapter(chapter: InsertChapter): Promise<Chapter>;
  updateChapter(id: string, updates: Partial<InsertChapter>): Promise<Chapter | undefined>;
  deleteChapter(id: string): Promise<boolean>;
  
  // File operations
  getMangaImages(title: string, chapterNumber: number): Promise<string[]>;
  saveMangaImages(title: string, chapterNumber: number, files: Express.Multer.File[]): Promise<string[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private mangaList: Map<string, Manga>;
  private chapterList: Map<string, Chapter>;

  constructor() {
    this.users = new Map();
    this.mangaList = new Map();
    this.chapterList = new Map();
    
    // Create manga directory if it doesn't exist
    const mangaDir = path.join(process.cwd(), 'public', 'manga');
    if (!fs.existsSync(mangaDir)) {
      fs.mkdirSync(mangaDir, { recursive: true });
    }
    
    // Initialize with some sample manga
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleManga: Manga[] = [
      {
        id: '1',
        title: 'Sakura Dreams',
        description: 'A heartwarming tale of friendship and adventure set in modern Tokyo.',
        coverImage: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        totalChapters: 12,
        createdAt: new Date(),
      },
      {
        id: '2',
        title: 'Neon Chronicles',
        description: 'Cyberpunk adventure in a world where technology and humanity collide.',
        coverImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        totalChapters: 8,
        createdAt: new Date(),
      },
      {
        id: '3',
        title: 'Mystic Realms',
        description: 'Fantasy epic about a young mage discovering their true powers.',
        coverImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        totalChapters: 15,
        createdAt: new Date(),
      },
    ];

    sampleManga.forEach(manga => this.mangaList.set(manga.id, manga));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllManga(): Promise<Manga[]> {
    return Array.from(this.mangaList.values());
  }

  async getManga(id: string): Promise<Manga | undefined> {
    return this.mangaList.get(id);
  }

  async getMangaByTitle(title: string): Promise<Manga | undefined> {
    return Array.from(this.mangaList.values()).find(
      (manga) => manga.title.toLowerCase() === title.toLowerCase(),
    );
  }

  async createManga(insertManga: InsertManga): Promise<Manga> {
    const id = randomUUID();
    const manga: Manga = { 
      ...insertManga, 
      id, 
      createdAt: new Date() 
    };
    this.mangaList.set(id, manga);
    return manga;
  }

  async updateManga(id: string, updates: Partial<InsertManga>): Promise<Manga | undefined> {
    const manga = this.mangaList.get(id);
    if (!manga) return undefined;
    
    const updatedManga = { ...manga, ...updates };
    this.mangaList.set(id, updatedManga);
    return updatedManga;
  }

  async deleteManga(id: string): Promise<boolean> {
    return this.mangaList.delete(id);
  }

  async getChaptersByMangaId(mangaId: string): Promise<Chapter[]> {
    return Array.from(this.chapterList.values()).filter(
      (chapter) => chapter.mangaId === mangaId,
    );
  }

  async getChapter(mangaId: string, chapterNumber: number): Promise<Chapter | undefined> {
    return Array.from(this.chapterList.values()).find(
      (chapter) => chapter.mangaId === mangaId && chapter.chapterNumber === chapterNumber,
    );
  }

  async createChapter(insertChapter: InsertChapter): Promise<Chapter> {
    const id = randomUUID();
    const chapter: Chapter = { 
      ...insertChapter, 
      id, 
      createdAt: new Date() 
    };
    this.chapterList.set(id, chapter);
    return chapter;
  }

  async updateChapter(id: string, updates: Partial<InsertChapter>): Promise<Chapter | undefined> {
    const chapter = this.chapterList.get(id);
    if (!chapter) return undefined;
    
    const updatedChapter = { ...chapter, ...updates };
    this.chapterList.set(id, updatedChapter);
    return updatedChapter;
  }

  async deleteChapter(id: string): Promise<boolean> {
    return this.chapterList.delete(id);
  }

  async getMangaImages(title: string, chapterNumber: number): Promise<string[]> {
    const chapterDir = path.join(process.cwd(), 'public', 'manga', title, chapterNumber.toString());
    
    try {
      if (!fs.existsSync(chapterDir)) {
        return [];
      }
      
      const files = fs.readdirSync(chapterDir);
      const imageFiles = files
        .filter(file => /\.(jpg|jpeg|png|webp|gif)$/i.test(file))
        .sort()
        .map(file => `/manga/${title}/${chapterNumber}/${file}`);
      
      return imageFiles;
    } catch (error) {
      console.error('Error reading manga images:', error);
      return [];
    }
  }

  async saveMangaImages(title: string, chapterNumber: number, files: Express.Multer.File[]): Promise<string[]> {
    const chapterDir = path.join(process.cwd(), 'public', 'manga', title, chapterNumber.toString());
    
    try {
      if (!fs.existsSync(chapterDir)) {
        fs.mkdirSync(chapterDir, { recursive: true });
      }
      
      const savedFiles: string[] = [];
      
      for (const file of files) {
        const filename = `page-${Date.now()}-${file.originalname}`;
        const filepath = path.join(chapterDir, filename);
        
        fs.writeFileSync(filepath, file.buffer);
        savedFiles.push(`/manga/${title}/${chapterNumber}/${filename}`);
      }
      
      return savedFiles;
    } catch (error) {
      console.error('Error saving manga images:', error);
      throw new Error('Failed to save images');
    }
  }
}

export const storage = new MemStorage();
