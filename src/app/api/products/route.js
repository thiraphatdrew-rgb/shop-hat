import { connectMongoDB } from "../../../../lib/mongodb";
import Product from "../../../../models/product";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { productName, price, img, pmEmail } = await req.json();
  await connectMongoDB();
  await Product.create({ productName, price, img, pmEmail });

  return NextResponse.json({ message: "สร้างรายการสินค้า" }, { status: 201 });
}

export async function GET(req) {
  await connectMongoDB();
  const  pmEmail  = req.nextUrl.searchParams.get("email");
  const products = await Product.find({ pmEmail });
  return NextResponse.json({ products });
}

export async function DELETE(req) {
  await connectMongoDB();
  const id = req.nextUrl.searchParams.get("email");
  await Product.findByIdAndDelete(id);
  return NextResponse.json({ message: "ลบสินค้า" }, { status: 200 });
}

export async function PUT(req) {
  const id = req.nextUrl.searchParams.get("id");
  const {productName,price ,img} = await req.json();
  await connectMongoDB();
  await Product.findByIdAndUpdate(id, {productName,price ,img});

  return NextResponse.json({ message: "อัปเดตสินค้าสำเร็จ" }, { status: 200 });
}
