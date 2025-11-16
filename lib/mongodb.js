import mongoose from "mongoose";

export const connectMongoDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("เชื่อมต่อฐานข้อมูลสำเร็จ")

    }catch(error) {
        console.log("เกิดข้อผิดพลาดการเชื่อมต่อกับฐานข้อมูล: ", error)
    }
}