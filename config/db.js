import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()
import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);


export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");
    } catch (err) {
        console.error("DB connection failed", err);
        process.exit(1);
    }
};
