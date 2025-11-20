'use client'
import React, {useState} from 'react'
import { useSession } from 'next-auth/react'
import Navbar from './components/Navbar';
import Container from './components/Container';
import { redirect } from 'next/navigation';
import { useEffect } from "react";
import Image from 'next/image';
function WelcomeUserPage() {
  
const [productData, setProductData] = useState([]); 

    const getProducts = async () => {
        try{
            const res = await fetch('http://localhost:3000/api/public/products',{
                cache: "no-store"
            })

            if(!res.ok){
                throw new Error(`การดึงข้อมูลสินค้าล้มเหลว`);
            }
            
            const data = await res.json();
            console.log("Data Received:", data);
            
            setProductData(data.products); 

        } catch(error){
            console.error("เกิดข้อผิดพลาดในการดึงข้อมูลสินค้า:", error);
        } 
    }

    useEffect(() => {

            getProducts();
        
    }, []) 

   

  return (
    <Container>
      <Navbar  />
       <div className="grid grid-cols-5 m-15 gap-15 rounded-md">
            {productData && productData.length > 0 ? (
              productData.map(val => (
      
               <div key={val._id} className="flex flex-col  justify-center transition ease-in-out hover:scale-[1.1] cursor-pointer">
                           <div className="relative h-40">
                             <Image
                               src={val.img}
                               alt="รูปภาพสินค้า"
                               fill
                             />
                           </div>
                           <div>
                             <p className="font-semibold">{val.productName}</p>
                             <p className="">฿{val.price}</p>
                           </div>
                         </div>
                     
                     
              ))
            ):(
              <p className="bg-red-500">ตอนนี้ยังไม่มีสินค้า</p>
            )}
                    </div>
    </Container>
  )
}

export default WelcomeUserPage
