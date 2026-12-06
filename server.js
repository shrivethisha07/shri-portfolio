// ==========================================
// NATIVE NODE.JS SERVER WITH MONGODB
// ==========================================

const http = require("http");
const fs = require("fs");
const path = require("path");
const { MongoClient } = require("mongodb");

// ==========================================
// PORT
// ==========================================

const PORT = 3000;

// ==========================================
// MONGODB CONNECTION
// ==========================================

const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

let profileCollection;

// Connect to MongoDB
async function connectDB() {
    try {
        await client.connect();

        console.log("✅ MongoDB Connected Successfully");

        const db = client.db("profiledb");

        profileCollection = db.collection("profile");

        console.log("✅ Database Ready");

    } catch (err) {
        console.log("❌ MongoDB Connection Error");
        console.log(err);
    }
}

connectDB();

// ==========================================
// SERVER CREATE
// ==========================================

const server = http.createServer((req, res) => {

    // ======================================
    // CONTACT FORM POST
    // ======================================

    if (req.url === "/submit" && req.method === "POST") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk.toString();
        });

        req.on("end", async () => {

            try {

                const data = JSON.parse(body);

                // Save to MongoDB
                await profileCollection.insertOne({
                    name: data.name,
                    email: data.email,
                    mobile: data.mobile
                });

                console.log("\n==============================");
                console.log("📩 New Contact Details");
                console.log("==============================");
                console.log("Name   :", data.name);
                console.log("Email  :", data.email);
                console.log("Mobile :", data.mobile);
                console.log("==============================");
                console.log("✅ Data Saved to MongoDB\n");

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    success: true,
                    message: "Data Saved Successfully"
                }));

            } catch (err) {

                console.log("❌ Error:", err);

                res.writeHead(500, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    success: false,
                    message: "Error Saving Data"
                }));
            }

        });

        return;
    }

    // ======================================
    // SERVE STATIC FILES
    // ======================================

    let filePath =
        req.url === "/"
            ? "./index.html"
            : "." + req.url;

    let ext = path.extname(filePath);

    const contentType = {

        ".html": "text/html",
        ".css": "text/css",
        ".js": "text/javascript",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".gif": "image/gif",
        ".ico": "image/x-icon"

    }[ext] || "text/plain";

    fs.readFile(filePath, (err, data) => {

        if (err) {

            res.writeHead(404);

            res.end("File Not Found");

        } else {

            res.writeHead(200, {
                "Content-Type": contentType
            });

            res.end(data);
        }

    });

});

// ==========================================
// START SERVER
// ==========================================

server.listen(PORT, () => {

    console.log("--------------------------------");
    console.log("🚀 Node.js Server Running");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("--------------------------------");

});