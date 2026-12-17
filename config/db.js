import mongoose from "mongoose";

export default connectDB = async () => {
    try {
        await mongoose.connect("")
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("Database not connected");
    }
};