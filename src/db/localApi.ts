import initSqlJs, { type Database, type SqlValue } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";

// Store the SQLite file as one IndexedDB record. Reload it for every operation so
// another tab's committed changes are visible before making a new change.
const sqlPromise = initSqlJs({ locateFile: () => wasmUrl });
const storageName = "ezpos-local-sqlite";
const storageKey = "database";
let pending: Promise<unknown> = Promise.resolve();

function openStorage(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(storageName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("files");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () =>
      reject(new Error("Database storage is blocked by another tab."));
  });
}

async function readFile(): Promise<Uint8Array | undefined> {
  const storage = await openStorage();
  try {
    return await new Promise((resolve, reject) => {
      const request = storage
        .transaction("files", "readonly")
        .objectStore("files")
        .get(storageKey);
      request.onsuccess = () =>
        resolve(request.result as Uint8Array | undefined);
      request.onerror = () => reject(request.error);
    });
  } finally {
    storage.close();
  }
}

async function writeFile(data: Uint8Array): Promise<void> {
  const storage = await openStorage();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = storage.transaction("files", "readwrite");
      transaction.objectStore("files").put(data, storageKey);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () =>
        reject(transaction.error ?? new Error("Database write aborted."));
    });
  } finally {
    storage.close();
  }
}

const schema = `
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
    passwordHash TEXT NOT NULL, salt TEXT NOT NULL, taxPercentage REAL NOT NULL DEFAULT 0,
    firstLogin INTEGER NOT NULL DEFAULT 1, createdAt TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, pin TEXT NOT NULL,
    isAdmin INTEGER NOT NULL, accountId INTEGER NOT NULL REFERENCES accounts(id), createdAt TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL,
    accountId INTEGER NOT NULL REFERENCES accounts(id), createdAt TEXT NOT NULL,
    UNIQUE(id, accountId)
  );
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, price REAL NOT NULL,
    categoryId INTEGER NOT NULL, accountId INTEGER NOT NULL REFERENCES accounts(id), createdAt TEXT NOT NULL,
    FOREIGN KEY(categoryId, accountId) REFERENCES categories(id, accountId)
  );
`;

async function withDatabase<T>(
  operation: (db: Database) => Promise<{ value: T; changed?: boolean }>,
): Promise<T> {
  const run = async () => {
    const SQL = await sqlPromise;
    const file = await readFile();
    const db = file ? new SQL.Database(file) : new SQL.Database();
    try {
      db.run(schema);
      const result = await operation(db);
      if (result.changed) await writeFile(db.export());
      return result.value;
    } finally {
      db.close();
    }
  };
  // Web Locks serialize read-modify-write cycles across tabs; the queue also
  // serializes calls within this tab on browsers without Web Locks.
  const task = pending.then(() =>
    navigator.locks ? navigator.locks.request(storageName, run) : run(),
  );
  pending = task.catch(() => undefined);
  return task;
}

type Row = Record<string, SqlValue>;
function rows(db: Database, sql: string, params: SqlValue[] = []): Row[] {
  const statement = db.prepare(sql, params);
  const result: Row[] = [];
  try {
    while (statement.step()) result.push(statement.getAsObject());
  } finally {
    statement.free();
  }
  return result;
}

function account(row: Row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    taxPercentage: row.taxPercentage,
    firstLogin: Boolean(row.firstLogin),
    createdAt: row.createdAt,
  };
}

function currentAccountId(): number | null {
  try {
    const stored = JSON.parse(localStorage.getItem("account") ?? "null");
    return Number.isInteger(stored?.id) ? stored.id : null;
  } catch {
    return null;
  }
}

function hex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: new TextEncoder().encode(salt),
      iterations: 210000,
    },
    key,
    256,
  );
  return hex(new Uint8Array(bits));
}

class RequestError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}

function text(value: unknown, label: string): string {
  if (typeof value !== "string" || !value.trim())
    throw new RequestError(`${label} is required.`);
  return value.trim();
}

function positiveId(value: unknown): number {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1)
    throw new RequestError("Invalid ID.");
  return id;
}

function response(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function protectLastAdmin(db: Database, employeeId: number, accountId: number) {
  const lastAdmin = rows(
    db,
    `SELECT id FROM employees
     WHERE id = ? AND accountId = ? AND isAdmin = 1
       AND (SELECT COUNT(*) FROM employees WHERE accountId = ? AND isAdmin = 1) = 1`,
    [employeeId, accountId, accountId],
  );
  if (lastAdmin.length) {
    throw new RequestError(
      "At least one administrator is required. Add another administrator first.",
      409,
    );
  }
}

/** Local replacement for the app's former HTTP API; never sends a network request. */
export async function localFetch(
  path: string,
  options: RequestInit = {},
): Promise<Response> {
  try {
    const method = (options.method ?? "GET").toUpperCase();
    const body: Record<string, unknown> = options.body
      ? JSON.parse(String(options.body))
      : {};
    const segments = path.replace(/^\/+|\/+$/g, "").split("/");
    const value = await withDatabase<unknown>(async (db) => {
      const now = new Date().toISOString();
      if (
        segments[0] === "auth" &&
        segments[1] === "register" &&
        method === "POST"
      ) {
        const name = text(body.name, "Name");
        const email = text(body.email, "Email").toLowerCase();
        const password = text(body.password, "Password");
        if (rows(db, "SELECT id FROM accounts WHERE email = ?", [email]).length)
          throw new RequestError(
            "An account with this email already exists.",
            409,
          );
        const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
        const hash = await hashPassword(password, salt);
        db.run(
          "INSERT INTO accounts (name, email, passwordHash, salt, createdAt) VALUES (?, ?, ?, ?, ?)",
          [name, email, hash, salt, now],
        );
        return {
          value: account(
            rows(
              db,
              "SELECT * FROM accounts WHERE id = last_insert_rowid()",
            )[0],
          ),
          changed: true,
        };
      }
      if (
        segments[0] === "auth" &&
        segments[1] === "login" &&
        method === "POST"
      ) {
        const email = text(body.email, "Email").toLowerCase();
        const password = text(body.password, "Password");
        const found = rows(db, "SELECT * FROM accounts WHERE email = ?", [
          email,
        ])[0];
        if (
          !found ||
          (await hashPassword(password, String(found.salt))) !==
            found.passwordHash
        )
          throw new RequestError("Invalid email or password.", 401);
        return { value: account(found) };
      }

      const accountId = currentAccountId();
      if (
        !accountId ||
        !rows(db, "SELECT id FROM accounts WHERE id = ?", [accountId]).length
      )
        throw new RequestError("Please sign in to a local account.", 401);
      if (
        segments[0] === "auth" &&
        segments[1] === "session" &&
        method === "GET"
      ) {
        return {
          value: account(
            rows(db, "SELECT * FROM accounts WHERE id = ?", [accountId])[0],
          ),
        };
      }
      if (
        segments[0] === "auth" &&
        segments[1] === "updateacc" &&
        method === "PATCH"
      ) {
        if (positiveId(segments[2]) !== accountId)
          throw new RequestError("Account not found.", 404);
        const current = rows(db, "SELECT * FROM accounts WHERE id = ?", [
          accountId,
        ])[0];
        const tax =
          body.taxPercentage === undefined
            ? Number(current.taxPercentage)
            : Number(body.taxPercentage);
        if (!Number.isFinite(tax) || tax < 0)
          throw new RequestError("Invalid tax percentage.");
        const firstLogin =
          body.firstLogin === undefined
            ? Number(current.firstLogin)
            : Number(Boolean(body.firstLogin));
        db.run(
          "UPDATE accounts SET taxPercentage = ?, firstLogin = ? WHERE id = ?",
          [tax, firstLogin, accountId],
        );
        return {
          value: account(
            rows(db, "SELECT * FROM accounts WHERE id = ?", [accountId])[0],
          ),
          changed: true,
        };
      }

      const table =
        segments[0] === "productcategory" ? "categories" : segments[0];
      if (!["employees", "categories", "products"].includes(table))
        throw new RequestError("Unknown local operation.", 404);
      if (method === "GET" && segments.length === 1) {
        const result = rows(
          db,
          `SELECT * FROM ${table} WHERE accountId = ? ORDER BY id`,
          [accountId],
        );
        return {
          value:
            table === "employees"
              ? result.map((row) => ({ ...row, isAdmin: Boolean(row.isAdmin) }))
              : result,
        };
      }
      if (method === "POST" && segments.length === 1) {
        if (positiveId(body.accountId) !== accountId)
          throw new RequestError("Invalid account.", 403);
        if (table === "employees") {
          const name = `${text(body.firstName, "First name")} ${text(body.lastName, "Last name")}`;
          const pin = text(body.pin, "PIN");
          if (!/^\d{4}$/.test(pin))
            throw new RequestError("PIN must contain 4 digits.");
          db.run(
            "INSERT INTO employees (name, pin, isAdmin, accountId, createdAt) VALUES (?, ?, ?, ?, ?)",
            [name, pin, Number(Boolean(body.isAdmin)), accountId, now],
          );
        } else if (table === "categories") {
          db.run(
            "INSERT INTO categories (name, accountId, createdAt) VALUES (?, ?, ?)",
            [text(body.name, "Name"), accountId, now],
          );
        } else {
          const price = Number(body.price);
          if (!Number.isFinite(price) || price < 0 || body.price === "")
            throw new RequestError("Invalid price.");
          db.run(
            "INSERT INTO products (name, price, categoryId, accountId, createdAt) VALUES (?, ?, ?, ?, ?)",
            [
              text(body.name, "Name"),
              price,
              positiveId(body.categoryId),
              accountId,
              now,
            ],
          );
        }
        return {
          value: rows(
            db,
            `SELECT * FROM ${table} WHERE id = last_insert_rowid()`,
          )[0],
          changed: true,
        };
      }
      if (method === "DELETE" && segments.length === 2) {
        const id = positiveId(segments[1]);
        if (table === "employees") protectLastAdmin(db, id, accountId);
        db.run(`DELETE FROM ${table} WHERE id = ? AND accountId = ?`, [
          id,
          accountId,
        ]);
        if (!db.getRowsModified())
          throw new RequestError("Record not found.", 404);
        return { value: { success: true }, changed: true };
      }
      if (
        method === "PATCH" &&
        table === "employees" &&
        segments.length === 1
      ) {
        const pin = text(body.pin, "PIN");
        if (!/^\d{4}$/.test(pin))
          throw new RequestError("PIN must contain 4 digits.");
        const employeeId = positiveId(body.id);
        if (!body.isAdmin) protectLastAdmin(db, employeeId, accountId);
        db.run(
          "UPDATE employees SET name = ?, pin = ?, isAdmin = ? WHERE id = ? AND accountId = ?",
          [
            `${text(body.firstName, "First name")} ${text(body.lastName, "Last name")}`,
            pin,
            Number(Boolean(body.isAdmin)),
            employeeId,
            accountId,
          ],
        );
        if (!db.getRowsModified())
          throw new RequestError("Employee not found.", 404);
        return { value: { success: true }, changed: true };
      }
      if (method === "PATCH" && table === "products" && segments.length === 2) {
        const price = Number(body.price);
        if (!Number.isFinite(price) || price < 0 || body.price === "")
          throw new RequestError("Invalid price.");
        db.run(
          "UPDATE products SET name = ?, price = ?, categoryId = ? WHERE id = ? AND accountId = ?",
          [
            text(body.name, "Name"),
            price,
            positiveId(body.categoryId),
            positiveId(segments[1]),
            accountId,
          ],
        );
        if (!db.getRowsModified())
          throw new RequestError("Product not found.", 404);
        return { value: { success: true }, changed: true };
      }
      throw new RequestError("Unknown local operation.", 404);
    });
    return response(value);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Local database error.";
    const status =
      error instanceof RequestError
        ? error.status
        : message.includes("FOREIGN KEY constraint failed")
          ? 409
          : 500;
    const detail =
      status === 409 && message.includes("FOREIGN KEY")
        ? "The selected category is invalid or still contains products."
        : message;
    return response({ message: detail, msg: detail }, status);
  }
}
