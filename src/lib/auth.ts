import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");
const USERS_FILE = join(DATA_DIR, "users.json");

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  phone: string;
  passwordHash: string;
  createdAt: string;
}

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadUsers(): User[] {
  ensureDataDir();
  if (!existsSync(USERS_FILE)) {
    writeFileSync(USERS_FILE, "[]", "utf-8");
    return [];
  }
  try {
    return JSON.parse(readFileSync(USERS_FILE, "utf-8"));
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  ensureDataDir();
  writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derivedKey}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  const derivedKey = scryptSync(password, salt, 64);
  return timingSafeEqual(derivedKey, Buffer.from(key, "hex"));
}

function generateToken(): string {
  return randomBytes(32).toString("hex");
}

export function registerUser(
  name: string,
  username: string,
  email: string,
  phone: string,
  password: string
): { success: boolean; message: string } {
  const users = loadUsers();
  const existing = users.find((u) => u.email === email.toLowerCase());
  if (existing) {
    return { success: false, message: "Email already registered" };
  }

  const user: User = {
    id: randomBytes(8).toString("hex"),
    name,
    username,
    email: email.toLowerCase(),
    phone,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  saveUsers(users);
  return { success: true, message: "Registration successful" };
}

export function loginUser(
  email: string,
  password: string
): { success: boolean; message: string; token?: string; user?: { name: string; username: string; email: string; phone: string } } {
  const users = loadUsers();
  const user = users.find((u) => u.email === email.toLowerCase());
  if (!user) {
    return { success: false, message: "Invalid email or password" };
  }

  if (!verifyPassword(password, user.passwordHash)) {
    return { success: false, message: "Invalid email or password" };
  }

  const token = generateToken();

  return {
    success: true,
    message: "Login successful",
    token,
    user: { name: user.name, username: user.username, email: user.email, phone: user.phone },
  };
}
