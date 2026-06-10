import "dotenv/config";
import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.DB_URI;

if (!uri) {
    throw new Error("DB_URI is required in your environment variables");
}

export const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

export const connectDB = async () => {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("MongoDB connected!");
};

export const closeDB = async () => {
    await client.close();
};

const db = client.db("CarRent");
export const carrentCollection = db.collection("carrent");
export const BookingCollection = db.collection("booking");
