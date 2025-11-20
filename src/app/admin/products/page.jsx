"use client";
import React, { useState, useEffect } from "react";
import AdminNav from "../components/AdminNav";
import SideNav from "../components/SideNav";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DeleteBtn from "./DeleteBtn";
function AdminUsersManagePage() {
  const { data: session, status } = useSession();

  const [allProductsData, setAllProductsData] = useState([]);

const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [error, setError] = useState("");



const [editForm, setEditForm] = useState(false);

  const [editProduct, setEditProduct] = useState(null);


  const handleOpenFormedit = (product) => {
    setEditProduct(product);
    setEditForm(true);
    setProductName(product.productName)
    setPrice(product.price)
    setImg(product.img)
  };

    const handleCloseedit = () => {
    setEditForm(false);
    setEditProduct(null); 
   
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();

 
    const productId = editProduct?._id;
    if (!productId) {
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
        `http://localhost:3000/api/products?id=${productId}`,{
          method: "PUT", 
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productName, price, img
          }),
        }
      );

      if (res.ok) {
        setError("");
        handleCloseedit(); 
        getAllProductsData(); 
        window.location.reload(); 
      } else {
        throw new Error("การจัดการพนักงานล้มเหลว");
      }
    } catch (error) {
      console.log("Error updating product:", error);
    }
  };



  console.log("allProductsData: ", allProductsData);
  const getAllProductsData = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/totalproducts", {
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error("Failed to fetch user");
      }

      const data = await res.json();
      setAllProductsData(data.totalProducts);
    } catch (error) {
      console.log("Error loading products", error);
    }
  };
  useEffect(() => {
    getAllProductsData();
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
  

    if (status === "loading") {
        return
    }
    
    if (status !== "authenticated") {
        redirect("/login"); 
    }
  if (!session?.user?.role === "admin") redirect("/welcome");


  return (
    <div>
      <AdminNav session={session} />
      <div className="grow">
        <div className="container mx-auto">
          <div className="flex mt-10">
            <SideNav />
            <div className="p-10">
              <h3 className="text-3xl mb-3">Manage Products</h3>
              <div className="shadow-lg overflow-x-auto">
                <table className="text-left rounded-md mt-3 table-fixed w-full">
                  <thead>
                    <tr className="bg-gray-400">
                      <th className="p-5 text-center">PostID</th>
                      <th className="p-5 text-center">Name</th>
                      <th className="p-5 text-center">Product Image</th>
                      <th className="p-5 text-center">Price</th>
                      <th className="p-5 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allProductsData?.map(val => (
                      <tr key={val._id}>
                        <td className="p-5 text-center">{val._id}</td>
                        <td className="p-5 text-center">{val.productName}</td>
                        <td className="p-5 text-center">
                          <Image
                            className="my-3 rounded-md"
                            src={val.img}
                            width={80}
                            height={80}
                            alt={val.img}
                          ></Image>
                        </td>
                        <td className="p-5 text-center">{val.price}</td>
                        <td className="p-5 text-center">
                                                                    <button  onClick={() => handleOpenFormedit(val)}     className="cursor-pointer bg-gray-500 text-white border  py-1.5 px-3 rounded-md text-lg my-2"
>Edit</button>
                          <DeleteBtn  id={val._id}/>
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
            <h1 className="text-3xl">แก้ไขสินค้า</h1>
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
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                />
                <input
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
                <input
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  value={img}
                  onChange={(e) => setImg(e.target.value)}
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
                  className="cursor-pointer text-lg border rounded-lg px-3 mt-3 hover:bg-green-400"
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

export default AdminUsersManagePage;
