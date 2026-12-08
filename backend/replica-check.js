
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./config/config.env" });

async function monitorReplicaSet() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const admin = mongoose.connection.db.admin();
    const result = await admin.command({ hello: 1 });

    console.log("\n===== REPLICA SET STATUS =====");

    console.log("Replica Set:", result.setName);
    console.log("Primary:", result.primary);

    console.log("\n===== MEMBERS =====");

    for (const host of result.hosts || []) {
      let role = "SECONDARY";

      if (host === result.primary) {
        role = "PRIMARY";
      }

      console.log(`${host} -> ${role}`);
    }

  } catch (error) {
    console.error("Monitoring failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

monitorReplicaSet();
