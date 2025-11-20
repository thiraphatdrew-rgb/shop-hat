"use client";

import React, { useState, useEffect } from "react";
import AdminNav from "../components/AdminNav";
import SideNav from "../components/SideNav";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DeleteBtn from "./DeleteBtn";
function AdminPMManagePage() {
  const { data: session,status } = useSession();
  
  if (!session?.user?.role === "admin") redirect("/welcome");

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");


  const [allempData, setAllempData] = useState([]);

    console.log("allempData ", allempData);

  const [editForm, setEditForm] = useState(false);

  const [editemp, setEditemp] = useState(null); 


  const handleOpenFormedit = (emp) => {
    setEditemp(emp);
    setEditForm(true);
    setName(emp.name)
    setRole(emp.role)
  };

    const handleCloseedit = () => {
    setEditForm(false);
    setEditemp(null); 
    setName(""); 
    setRole("");
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();

 
    const empId = editemp?._id;
    if (!empId) {
      setError("ไม่พบ ID สินค้าสำหรับการแก้ไข");
      return;
    }

      if (status === "loading") {
          return
      }
      
      if (status !== "authenticated") {
          redirect("/login"); 
      }
  

    try {
      const res = await fetch(
`http://localhost:3000/api/totalemps?id=${empId}`, {
          method: "PUT", 
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            role,
          }),
        }
      );

      if (res.ok) {
        setError("");
        handleCloseedit(); 
        getAllempsData(); 
        window.location.reload(); 
      } else {
        throw new Error("การจัดการพนักงานล้มเหลว");
      }
    } catch (error) {
      console.log("Error updating product:", error);
    }
  };

  const getAllempsData = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/totalusers", {
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error("Failed to fetch user");
      }
      const data = await res.json();
      setAllempData(data.totalemps);
    } catch (error) {
      console.log("Error loading users: ", error);
    }
  };

  useEffect(() => {
    getAllempsData();
  }, []);

   useEffect(() => {
      const isModalOpen = editForm;
      if (isModalOpen) {
        document.body.classList.add("modal-open-lock");
      } else {
        document.body.classList.remove("modal-open-lock");
      }
      return () => {
        document.body.classList.remove("modal-open-lock");
      };
    }, [editForm]);
  

  return (
<div>    
      <AdminNav session={session} />
      <div className="grow">
        <div className="container mx-auto">
          <div className="flex mt-10">
            <SideNav />
            <div className="p-10">
              <h3 className="text-3xl mb-3">Manage Employee</h3>
              <div className="shadow-lg overflow-x-auto">
                <table className="text-left rounded-md mt-3 table-fixed w-full">
                  <thead>
                    <tr className="bg-gray-400">
                      <th className="p-5 text-center">ID</th>
                      <th className="p-5 text-center">Username</th>
                      <th className="p-5 text-center">Email</th>
                      <th className="p-5 text-center">Role</th>
                      <th className="p-5 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allempData?.map((val) => (
                    <tr key={val._id}>
                        <td className="p-5 text-center">{val._id}</td>
                        <td className="p-5 text-center">{val.name}</td>
                        <td className="p-5 text-center">{val.email}</td>
                        <td className="p-5 text-center">{val.role}</td>
                        <td className="p-5 text-center space-x-3">
                        <button  onClick={() => handleOpenFormedit(val)}     className="cursor-pointer bg-gray-500 text-white border  py-1.5 px-3 rounded-md text-lg my-2"
>Edit</button>
                         <DeleteBtn id={val._id}/>
                    </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>


 {editForm && (
        <div>
          <div className="fixed inset-0 bg-black opacity-50 z-40">
            <p></p>
          </div>
          <div
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                                    shadow-2xl w-[400px] p-5 bg-white
                                    z-50 rounded-2xl"
          >
            <h1 className="text-3xl">แก้ไข พนักงาน</h1>
            <hr className="my-3" />
            <form onSubmit={handleEditSubmit}>
              {error && (
                <div className="mb-2 text-white bg-red-500 w-fit rounded-md px-2 py-0.5">
                  {error}
                </div>
              )}
              <div className="flex gap-3 flex-col ">
                <input
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
                
              </div>
              <div className="flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  onClick={handleCloseedit}
                  className="cursor-pointer text-lg border rounded-lg px-3 mt-3 hover:bg-blue-300"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="cursor-pointer text-lg border rounded-lg px-3 mt-3  hover:bg-green-400"
                >
                  ยืนยัน
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPMManagePage;
