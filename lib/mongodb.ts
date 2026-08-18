import dns from "node:dns";
import { MongoClient } from "mongodb";

// Node's resolver can't use Windows' encrypted DNS (DoH) setup and gets
// ECONNREFUSED doing plain DNS SRV lookups against it. Point Node itself at
// a plain DNS server so the mongodb+srv:// lookup works, without touching
// the system's network configuration.
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Missing MONGODB_URI environment variable");
}

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  // Reuse the client across hot reloads in dev so we don't open a new
  // connection to Atlas on every file save.
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  clientPromise = new MongoClient(uri).connect();
}

export default clientPromise;
