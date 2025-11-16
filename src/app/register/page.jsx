"use client";

import { useState } from "react";
import React from "react";
import Container from "../components/Container";
import Link from "next/link";
import Navbar from "../components/Navbar";
function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      setError("กรุณากรอกข้อมูลให้ครบ");
      return;
    }
      if (password != confirmPassword) {
        setError("รหัสผ่านไม่ตรงกัน");
        return;
      }

try {


const resUserExists = await fetch("http://localhost:3000/api/userExists",{
  method: "POST",
  headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({email})
})

const {user} = await resUserExists.json();

if(user) {
  setError("อีเมลนี้ถูกไปใช้แล้ว")
  return;
}

    const res = await fetch("http://localhost:3000/api/register",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name, email, password
        })
    })

    if(res.ok){
        const form =e.target;
        setError("");
        setSuccess("ลงทะเบียนสำเร็จ")
        form.reset();
    }else{
        console.log("ผู้ใช้ลงทะเบียนไม่สำเร็จ")
    }
}catch(error) {
    console.log("เกิดข้อผิดพลาดระหว่างลงทะเบียน" , error)
}
    }
    
  return (
    <Container>
      <Navbar/>
      <div className="w-[400px] flex flex-col mx-auto mt-15 justi shadow-xl p-5 ">
        <div>
          <h1 className="text-3xl">ลงทะเบียน</h1>
        </div>
        <hr className="my-2" />
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="text-red-500 text-lg mb-2">
              <p>{error}</p>
            </div>
          )}

          {success && (
            <div className="text-green-500 text-lg mb-2">
              <p>{success}</p>
            </div>
          )}
          <input
            type="text"
            onChange={(e) => setName(e.target.value)}
            className="border rounded-md w-full px-3 py-1 text-lg mb-4"
            placeholder="ชื่อ"
          />
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded-md w-full px-3 py-1 text-lg mb-4"
            placeholder="อีเมล"
          />
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            className="border rounded-md w-full px-3 py-1 text-lg mb-4"
            placeholder="รหัสผ่าน"
          />
          <input
            type="password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="border rounded-md w-full px-3 py-1 text-lg mb-4"
            placeholder="ยืนยันรหัสผ่าน"
          />
          <div className="flex justify-center mb-6 mt-3">
            <button
              type="submit"
              className="cursor-pointer border rounded-md px-2 py-1 text-xl bg-green-600 text-white " 
            >
             ยืนยันการลงทะเบียน
            </button>
          </div>
        </form>
      </div>
    </Container>
  );
}

export default RegisterPage;
