// MongoDB Operations Demo Script for Assignment 2
// Run this with: node mongo-demo.js

// This script demonstrates basic MongoDB operations including connecting to the database,
// I could not install robo3t, due to software incompatibility, on my linux system.

const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const dbName = "hikers";

async function runDemo() {
    const client = new MongoClient(url);

    try {
        await client.connect();
        console.log("Connected to MongoDB");

        const db = client.db(dbName);

        // Section B - Show all databases
        console.log("\nSECTION B: Database Operations");
        const adminDb = client.db().admin();
        const dbs = await adminDb.listDatabases();
        console.log(
            "All databases:",
            dbs.databases.map((db) => db.name)
        );

        // Create collection (if not exists) and show collections
        const collections = await db.listCollections().toArray();
        console.log(
            "Collections in hikers database:",
            collections.map((c) => c.name)
        );

        // Section B & C - Insert operations
        console.log("\nSECTION B & C: Insert Operations");

        // Insert one document
        const insertOneResult = await db.collection("posts").insertOne({
            title: "My First Blog Post",
            content: "This is the content of my first blog post",
            author: "John Doe",
            date: new Date(),
        });
        console.log("Inserted one document:", insertOneResult.insertedId);

        // Insert many documents
        const insertManyResult = await db.collection("posts").insertMany([
            {
                title: "Second Blog Post",
                content: "Content for second post",
                author: "Jane Smith",
                date: new Date(),
            },
            {
                title: "Third Blog Post",
                content: "Content for third post",
                author: "Bob Wilson",
                date: new Date(),
            },
        ]);
        console.log("Inserted multiple documents:", insertManyResult.insertedCount);

        // Section C - Find operations
        console.log("\nSECTION C: Find Operations");

        // Find all documents
        const allPosts = await db.collection("posts").find().toArray();
        console.log("All posts (find()):", allPosts.length, "documents");

        // Find one document
        const onePost = await db.collection("posts").findOne();
        console.log("One post (findOne()):", onePost.title);

        // Find hikers from main collection
        const allHikers = await db.collection("hikers").find().toArray();
        console.log("All hikers:", allHikers.length, "documents");

        // Update operations
        console.log("\nSECTION C: Update Operations");
        const updateResult = await db.collection("posts").updateOne({ title: "My First Blog Post" }, { $set: { content: "Updated content for first post" } });
        console.log("Updated documents:", updateResult.modifiedCount);

        // Delete operations
        console.log("\nSECTION C: Delete Operations");
        const deleteResult = await db.collection("posts").deleteOne({ title: "Third Blog Post" });
        console.log("Deleted documents:", deleteResult.deletedCount);

        // Final count
        const finalCount = await db.collection("posts").countDocuments();
        console.log("Final posts count:", finalCount);
    } catch (error) {
        console.error("❌ Error:", error);
    } finally {
        await client.close();
        console.log("\nDisconnected from MongoDB");
    }
}

runDemo();
