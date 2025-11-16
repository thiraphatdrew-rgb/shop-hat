import { connectMongoDB } from "../../../../../lib/mongodb";
import Product from "../../../../../models/product";
import { NextResponse } from "next/server";

export async function GET() {
    try{
        await connectMongoDB();
        const products = await Product.find({});

        return NextResponse.json({products}, {status:200})
    }catch(error) {
        return NextResponse.json({message: "ข้อผิดพลาดเซิร์ฟเวอร์ภายใน"})
    }
}