import { connectMongoDB } from "../../../../lib/mongodb";
import Product from "../../../../models/product";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { productName, price, img, adminEmail } = await req.json();
  await connectMongoDB();
  await Product.create({ productName, price, img, adminEmail });

  return NextResponse.json({ message: "สร้างรายการสินค้า" }, { status: 201 });
}

export async function GET(req) {
  await connectMongoDB();
  const adminEmail = req.nextUrl.searchParams.get("email");
  const products = await Product.find({ adminEmail });
  return NextResponse.json({ products });
}

export async function DELETE(req) {
  await connectMongoDB();
  const id = req.nextUrl.searchParams.get("email");
  await Product.findByIdAndDelete(id);
  return NextResponse.json({ message: "ลบสินค้า" }, { status: 200 });
}

export async function PUT(req) {
  // 1. ดึง ID ของสินค้าจาก URL
  // (สมมติว่าคุณใช้ App Router และ URL เป็น /api/products/[id])
  const id = req.nextUrl.searchParams.get("id");

  // 2. ดึงข้อมูลที่ต้องการอัปเดตจาก Request Body
  const {
    newProductName: productName,
    newPrice: price,
    newImg: img,
  } = await req.json();

  await connectMongoDB();

  // 3. ใช้ findByIdAndUpdate เพื่อค้นหาสินค้าด้วย ID และอัปเดตข้อมูล
  await Product.findByIdAndUpdate(id, { productName, price, img });

  return NextResponse.json({ message: "อัปเดตสินค้าสำเร็จ" }, { status: 200 });
}
