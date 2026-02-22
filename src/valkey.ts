import { RedisClient } from "bun";

const valkeyUrl = process.env.VALKEY_URL;

if (!valkeyUrl) {
  throw new Error("VALKEY_URL environment variable is not set");
}

const client = new RedisClient(valkeyUrl, {
  connectionTimeout: 10000,
  idleTimeout: 30000,
  autoReconnect: true,
  maxRetries: 5,
  enableAutoPipelining: true,
});

client.onconnect = () => {
  console.log("✅ Connected to AWS Valkey cluster");
};

client.onclose = (error) => {
  if (error) {
    console.error("❌ Disconnected from AWS Valkey cluster:", error);
  } else {
    console.log("ℹ️ Disconnected from AWS Valkey cluster");
  }
};

export async function connect() {
  await client.connect();
  return client;
}

export async function disconnect() {
  client.close();
}

export { client };
