const { MongoClient } = require("mongodb");

// Connection URL
const uri = "mongodb://127.0.0.1:27017"; // local MongoDB

// Database Name
const dbName = "studentDB";

async function main() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("✅ Connected successfully to MongoDB");

    const db = client.db(dbName);
    const students = db.collection("students");

    // Insert a sample student
    const result = await students.insertOne({ name: "ChermanEswar", age: 21, course: "IT" });
    console.log("Inserted student with _id:", result.insertedId);

    // Fetch all students
    const allStudents = await students.find().toArray();
    console.log("All Students:", allStudents);
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
  }
}

main();
