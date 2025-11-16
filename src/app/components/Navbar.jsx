"use client";
import React from "react";
import Link from "next/link";
import Logo from "../../../public/Logo.jpg";
import Image from "next/image";
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";
function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="flex justify-between items-center shadow-xl px-10">
      {!session ? (
        <>     <div>
        <Link href="/">
          <Image src={Logo} width={100} height={100} alt="logo hat"></Image>
        </Link>
      </div>
        <ul className="flex gap-3">
            <li>
              <Link href="/login" className="text-xl">
                เข้าสู่ระบบ
              </Link>
            </li>
            <li>
              <Link href="/register" className="text-xl">
                ลงทะเบียน
              </Link>
            </li>
            </ul>
      </>

      ): (
        <>
             <div>
        <Link href="/welcome">
          <Image src={Logo} width={100} height={100} alt="logo hat"></Image>
        </Link>
      </div>
    <ul className="flex gap-3">
            <li>
              <Link href="/pofile" className="text-xl">
                โปรไฟล์
              </Link>
            </li>
            <li>
              <a
                onClick={() => signOut()}
                className="cursor-pointer text-xl bg-red-500 text-white border py-2 px-3 rounded-md my-2"
              >
                ออกจากระบบ
              </a>
            </li>
            </ul>
        </>
      )}
        
    </nav>
  );
}

export default Navbar;
