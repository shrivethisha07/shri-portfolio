const { MongoClient } = require("mongodb");


// MongoDB URL

const url = "mongodb://127.0.0.1:27017";


// Create client

const client = new MongoClient(url);



async function connectDB(){

    try{

        await client.connect();

        console.log("✅ MongoDB Connected Successfully");


        const database = client.db("portfolioDB");


        const collection = database.collection("contacts");


        return collection;


    }

    catch(error){

        console.log("❌ MongoDB Connection Error:", error);

    }

}



module.exports = connectDB;