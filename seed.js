const mongoose = require("mongoose");
const Hiker = require("./src/models/Hiker");

mongoose.connect("mongodb://localhost:27017/hikers", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const seedHikers = [
    {
        name: "Tom",
        rank: 15,
        available: true,
        first_name: "Tom",
        last_name: "Smith",
    },
    {
        name: "Tom",
        rank: 45,
        available: true,
        first_name: "Tom",
        last_name: "Johnson",
    },
    {
        name: "Tom",
        rank: 65,
        available: true,
        first_name: "Tom",
        last_name: "Brown",
    },
    {
        name: "Alice",
        rank: 25,
        available: false,
        first_name: "Alice",
        last_name: "Wilson",
    },
];

async function seedDatabase() {
    try {
        await Hiker.deleteMany({});
        console.log("Cleared existing hikers");

        const hikers = await Hiker.insertMany(seedHikers);
        console.log("Seeded hikers:", hikers.length);

        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
}

seedDatabase();
