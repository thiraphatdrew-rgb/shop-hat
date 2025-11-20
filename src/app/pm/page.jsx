"use client";
import React, { useState, useEffect } from "react";
import Container from "../components/Container";
import Navbar from "../components/Navbar";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Image from "next/image";
import { useRouter } from "next/navigation";
import DeleteBtn from "./DeleteBtn";
function PMPage() {

  const { data: session, status } = useSession();
  const router = useRouter();
  const pmEmail = session?.user?.email;

  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editForm, setEditForm] = useState(false);

  const [productData, setProductData] = useState([]);
  const [editProduct, setEditProduct] = useState(null);



  useEffect(() => {
    const isModalOpen = showForm || editForm;
    if (isModalOpen) {
      document.body.classList.add("modal-open-lock");
    } else {
      document.body.classList.remove("modal-open-lock");
    }
    return () => {
      document.body.classList.remove("modal-open-lock");
    };
  }, [showForm, editForm]);

  useEffect(() => {
    if (status === "authenticated") {
      getproduct();
    }
  }, [status]);


  console.log(productName, price, img, error);

  const handleOpenFormcreate = () => {
    setShowForm(true);
  };
  const handleCloseFormcreate = () => {
    setShowForm(false);
  };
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
    setProductName(""); 
    setPrice("");
    setImg("");
  };

  useEffect(() => {
    if (editProduct) {
      setProductName(editProduct.productName);
      setPrice(editProduct.price);
      setImg(editProduct.img);
    }
  }, [editProduct]);

  const getproduct = async () => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/products?email=${pmEmail}`,
        { cache: "no-store" }
      );
      if (!res.ok) {
        throw new Error("การดึงข้อมูลสินค้าที่มาแสดงล้มเหลว");
      }
      const data = await res.json();
      console.log(data);
      setProductData(data.products);
    } catch (error) {
      console.log("เกิดข้อผิดพลาดในการโลหดสินค้า", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!productName || !price || !img) {
      setError("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName, price, img, pmEmail }),
      });

      if (res.ok) {
        setError("");
        handleCloseFormcreate();
        window.location.reload();
      } else {
        throw new Error("การสร้างสินค้าล้มเหลว");
      }
    } catch (error) {
      console.log(error);
    }
  };


  const handleEditSubmit = async (e) => {
    e.preventDefault();

 
    const productId = editProduct?._id;
    if (!productId) {
      setError("ไม่พบ ID สินค้าสำหรับการแก้ไข");
      return;
    }

  

    try {
      const res = await fetch(
        `http://localhost:3000/api/products?id=${productId}`,
        {
          method: "PUT", 
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productName,
            price,
             img,
          }),
        }
      );

      if (res.ok) {
        setError("");
        handleCloseedit(); 
        window.location.reload(); 
      } else {
        throw new Error("การอัปเดตสินค้าล้มเหลว");
      }
    } catch (error) {
      console.log("Error updating product:", error);
    }
  };


  if (status === "loading") {
    return;
  }

  console.log(session);
  if (!session) redirect("/login");


  return (
    <Container>
      <Navbar />

      <div className="flex justify-end mr-10 my-5">
        <div className=" bg-green-500 rounded-md px-3 shadow-md">
          <button
            onClick={handleOpenFormcreate}
            className="text-2xl cursor-pointer text-white py-0.5 "
          >
            เพิ่มสินค้า
          </button>
        </div>
      </div>

      {showForm && (
        <div>
          <div className="fixed inset-0 bg-black opacity-50 z-40">
            <p></p>
          </div>
          <div
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                                    shadow-2xl w-[400px] p-5 bg-white
                                    z-50 rounded-2xl"
          >
            <h1 className="text-3xl">เพิ่มสินค้า</h1>
            <hr className="my-3" />
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="mb-2 text-white bg-red-500 w-fit rounded-md px-2 py-0.5">
                  {error}
                </div>
              )}
              <div className="flex gap-3 flex-col ">
                <input
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  placeholder="ชื่อสินค้า"
                  onChange={(e) => setProductName(e.target.value)}
                />
                <input
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  placeholder="ราคา"
                  onChange={(e) => setPrice(e.target.value)}
                />
                <input
                  type="text"
                  className="border rounded px-2 py-1 w-full"
                  placeholder="รูปภาพ Url"
                  onChange={(e) => setImg(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  onClick={handleCloseFormcreate}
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

      <table>
        <thead className="bg-gray-500 text-white py-6 ">
          <tr>
            <th className="py-5 w-4/10 text-2xl">รูปภาพ</th>
            <th className="py-5 w-2/10 text-2xl">ชื่อ</th>
            <th className="py-5 w-2/10 text-2xl">ราคา</th>
            <th className="py-5 w-2/10 text-2xl">การจัดการ</th>
          </tr>
        </thead>
        {productData && productData.length > 0 ? (
          productData.map((val) => (
            <tbody key={val._id}>
              <tr className="shadow-xl">
                <td className="py-5 flex justify-center items-center ">
                  <div className="relative w-[200px] h-[100px]">
                    <Image
                      src={val.img}
                      fill
                      alt="ภาพสินค้า"
                      objectFit="contain"
                    ></Image>
                  </div>
                </td>
                <td className="py-5 text-center text-xl">{val.productName}</td>
                <td className="py-5 text-center text-xl">{val.price}</td>
                <td className="space-x-3 text-center">
                  <button
                    onClick={() => handleOpenFormedit(val)}
                    className="bg-gray-500 rounded px-2 text-2xl text-white shadow-md cursor-pointer py-0.5"
                  >
                    แก้ไข
                  </button>
                  <DeleteBtn id={val._id} />
                </td>
              </tr>
            </tbody>
          ))
        ) : (
          <tbody key="no-data">
            <tr>
              <td
                colSpan="4"
                className="py-5 text-center bg-red-500 text-white"
              >
                ตอนนี้ยังไม่มีสินค้า
              </td>
            </tr>
          </tbody>
        )}
      </table>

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
                  className="cursor-pointer text-lg border rounded-lg px-3 mt-3  hover:bg-green-400"
                >
                  ยืนยัน
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Container>
  );
}

export default PMPage
