import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import User from "../../../../models/user";

export async function GET(){
    await connectMongoDB();
    const totalUsers = await User.find({role: 'user'});
    const totalemps = await User.find({role: 'pm'});
    return NextResponse.json({totalUsers, totalemps});
}


export async function DELETE(req) {
    const id = req.nextUrl.searchParams.get("id");
    await connectMongoDB();
    await User.findByIdAndDelete(id);
    return NextResponse.json({message: "User deleted " }, {status: 200})
}


export async function PUT(req) {
  const id = req.nextUrl.searchParams.get("id");
  const {name,role ,} = await req.json();
  await connectMongoDB();
  await User.findByIdAndUpdate(id, {name, role});

  return NextResponse.json({ message: "อัปเดตสินค้าสำเร็จ" }, { status: 200 });
}