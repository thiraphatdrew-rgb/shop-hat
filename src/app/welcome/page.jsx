"use client";
import React, { useState } from "react";
import { useSession } from "next-auth/react";
import Navbar from "../components/Navbar";
import Container from "../components/Container";
import { redirect } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";
function WelcomeUserPage() {
  const { data: session, status } = useSession();
  const [productData, setProductData] = useState([]);

  const getProducts = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/public/products", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`การดึงข้อมูลสินค้าล้มเหลว`);
      }

      const data = await res.json();
      console.log("Data Received:", data);

      setProductData(data.products);
    } catch (error) {
      console.error("เกิดข้อผิดพลาดในการดึงข้อมูลสินค้า:", error);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      getProducts();
    }
  }, [status]);

  if (status === "loading") {
    return;
  }

  if (session?.user?.role === "admin") redirect("/admin");
  if (session?.user?.role === "pm") redirect("/pm");
  if (!session) redirect("/login");
  return (
    <Container>
      <Navbar session={session} />
      <div className="space-y-2 mt-4 ml-5 shadow-2xl w-fit px-10 py-2 rounded-md">
        <p className="text-lg  font-bold">ชื่อโปรไฟล์ {session?.user?.name}</p>
        <p className="text-lg  font-bold">ชื่อบัญชีอีเมล {session?.user?.email}</p>
      </div>

      <div className="grid grid-cols-5 m-15 gap-15 rounded-md ">
        {productData && productData.length > 0 ? (
          productData.map((val) => (
            <div key={val._id} className="flex flex-col  justify-center">
              <div className="relative h-40">
                <Image src={val.img} alt="รูปภาพสินค้า" fill />
              </div>
              <div>
                <p className="font-semibold">{val.productName}</p>
                <p className="text-red-500">{val.price}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="bg-red-500">ตอนนี้ยังไม่มีสินค้า</p>
        )}
      </div>
    </Container>
  );
}

export default WelcomeUserPage;
