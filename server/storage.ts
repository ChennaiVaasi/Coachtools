import { type User, type InsertUser, type Database, type InsertDatabase } from "@shared/schema";
import { db } from "./db";
import { users, databases } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllDatabases(): Promise<Database[]>;
  getDatabase(id: string): Promise<Database | undefined>;
  createDatabase(database: InsertDatabase): Promise<Database>;
  updateDatabase(id: string, data: Partial<InsertDatabase>): Promise<Database | undefined>;
  deleteDatabase(id: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getAllDatabases(): Promise<Database[]> {
    return await db.select().from(databases).orderBy(databases.uploadDate);
  }

  async getDatabase(id: string): Promise<Database | undefined> {
    const result = await db.select().from(databases).where(eq(databases.id, id));
    return result[0];
  }

  async createDatabase(database: InsertDatabase): Promise<Database> {
    const result = await db.insert(databases).values(database).returning();
    return result[0];
  }

  async updateDatabase(id: string, data: Partial<InsertDatabase>): Promise<Database | undefined> {
    const result = await db.update(databases).set(data).where(eq(databases.id, id)).returning();
    return result[0];
  }

  async deleteDatabase(id: string): Promise<boolean> {
    const result = await db.delete(databases).where(eq(databases.id, id)).returning();
    return result.length > 0;
  }
}

export const storage = new DbStorage();
