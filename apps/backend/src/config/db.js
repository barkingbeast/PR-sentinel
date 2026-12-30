import mongoose from "mongoose";

export const connectDB = async ()=>{
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI)
        console.log("MONGO DB connected")

    } catch (error) {
        console.error("mongodb connection error",error);
        process.exit(1);

    }
}