import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import Product from "../../../../models/product";

export async function GET(){
    await connectMongoDB();
    const totalProducts = await Product.find();
    return NextResponse.json({ totalProducts});
}

export async function DELETE(req) {
    const id = req.nextUrl.searchParams.get("id");
    await connectMongoDB();
    await Product.findByIdAndDelete(id);
    return NextResponse.json({message: "Product deleted" }, {status: 200})
}