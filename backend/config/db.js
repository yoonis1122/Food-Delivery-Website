import mongoose from "mongoose";

export const connectDb = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://greatStock:Yoonis123@cluster0.7toz2uv.mongodb.net/food-del?retryWrites=true&w=majority&appName=Cluster0"
        );
        console.log("✅ Database connected successfully");
    } catch (error) {
        console.error("❌ Database connection failed:", error.message);
        process.exit(1);
    }
};