import { client, connect, disconnect } from "./valkey";

async function main() {
  console.log("🚀 Starting Bun Valkey POC...\n");

  try {
    await connect();

    console.log("--- Testing Basic Operations ---\n");

    const key = "hi";
    const value = "hello world";

    console.log(`Setting key: "${key}" = "${value}"`);
    await client.set(key, value);
    console.log("✅ Set operation successful\n");

    console.log(`Getting key: "${key}"`);
    const retrievedValue = await client.get(key);
    console.log(`✅ Get operation successful: "${retrievedValue}"\n`);

    console.log(`Checking if key "${key}" exists`);
    const exists = await client.exists(key);
    console.log(`✅ Key exists: ${exists}\n`);

    console.log("--- Additional Tests ---\n");

    console.log("Testing hash operations...");
    await client.hmset("user:1", ["name", "John", "email", "john@example.com"]);
    const userName = await client.hget("user:1", "name");
    console.log(`✅ Hash get: user:1:name = "${userName}"\n`);

    console.log("Testing numeric operations...");
    await client.set("counter", "0");
    await client.incr("counter");
    await client.incr("counter");
    const counter = await client.get("counter");
    console.log(`✅ Counter value: ${counter}\n`);

    console.log("--- Cleanup ---\n");
    console.log(`Deleting key: "${key}"`);
    await client.del(key);
    console.log("✅ Delete operation successful\n");

    console.log("🎉 All tests passed!");
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  } finally {
    await disconnect();
  }
}

main();
