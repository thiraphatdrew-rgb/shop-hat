import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import User from "../../../../models/user";
import bcrypt from 'bcryptjs'
export async function POST(req) {
try{

    const {name, email, password} = await req.json();
    //ขั้นตอนการเพิ่มข้อมูลไปยังฐานข้อมูล
    const hashedPassword = await bcrypt.hash(password, 10)

    await connectMongoDB();
    await User.create({name,email,password: hashedPassword})


    return NextResponse.json({message: "ลงทะเบียนสำเร็จ"}, {status: 201})

}catch(error){
    return NextResponse.json({message: "An error ouccured while registrating the user."}, {status: 500});
}
}