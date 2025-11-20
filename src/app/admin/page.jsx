"use client";

import React from "react";
import AdminNav from "./components/AdminNav";
import Image from "next/image";
import Link from "next/link";
import SideNav from "./components/SideNav";
import Content from "./components/Content";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useState } from "react";
import { useEffect } from "react";
function AdminPage() {
  const { data: session ,status} = useSession();
  if (!session?.user?.role === "admin") redirect("/welcome");

  const [totalUsersData, setTotalUsersData] = useState([]);
  const [totalempsData, setTotalempsData] = useState([]);
  const [totalProductsData, setTotalProductsData] = useState([]);

  console.log(totalUsersData);
  console.log(totalempsData);
  console.log(totalProductsData);

  const getTotalUsers = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/totalusers", {
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error("Failed to fetch user");
      }
      const data = await res.json();
      setTotalUsersData(data.totalUsers);
      setTotalempsData(data.totalemps);
    } catch (error) {
      console.log("Error loading users: ", error);
    }
  };

  const getProductsUsers = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/totalproducts", {
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error("Failed to fetch posts");
      }
      const data = await res.json();
      setTotalProductsData(data.totalProducts);
    } catch (error) {
      console.log("Error loading posts: ", error);
    }
  };

  useEffect(() => {
    getTotalUsers();
    getProductsUsers();
  }, []);

if(status === 'loading') {
  return
}

    if (status !== "authenticated") {
        redirect("/login"); 
    }
  return (
    <div>
      <AdminNav session={session} />
      <div className="grow">
        <div className="container mx-auto">
          <div className="flex justify-start items-center mt-10">
            <SideNav />
            <Content
              totalUsersData={totalUsersData}
              totalProductsData={totalProductsData}
              totalempsData={totalempsData}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPage;
