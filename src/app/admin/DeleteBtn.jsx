"use client";
import React from "react";

function DeleteBtn({ id }) {
  const handleDelete = async () => {
    const conFirmed = confirm("คุณแน่ที่จะลบสินค้าชิ้นนี้หรือไม่");

    if (confirm) {
      const res = await fetch(`http://localhost:3000/api/products?id=${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        window.location.reload();
      }
    }
  };

  return (
    <a onClick={handleDelete} className="bg-red-500 rounded px-2 text-2xl text-white shadow-md cursor-pointer py-0.5">
      ลบ
    </a>
  );
}

export default DeleteBtn;
