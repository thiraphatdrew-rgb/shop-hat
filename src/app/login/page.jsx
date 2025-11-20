'use client'
import React from 'react'
import Container from '../components/Container'
import Link from 'next/link'
import { useState } from 'react'
import { signIn, useSession } from 'next-auth/react'
import { redirect, useRouter } from 'next/navigation'
import Navbar from '../components/Navbar'
function LoginPage() {

const{data: session, status} = useSession();

const [email,setEmail] = useState("");
const [password, setPassword] = useState("");
const [error , setError] = useState("");

const router = useRouter();

console.log(email, password, error)

const handleSubmit = async (e) => {
  e.preventDefault();

  try{

    
    const res = await signIn("credentials",{
      email,password, redirect: false
      
    })

    if(res.error) {
      setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง")
      return;
    }

    router.replace("welcome")

  }catch(error) {
    console.log(error)
  }
}

if (status === "loading") {
    return
  }

  if (status === "authenticated") {
    return 
  }

if(session?.user?.role=== 'admin') redirect('/admin')


  return (
    <Container>
      <Navbar />
    <div className='w-[400px] flex flex-col mx-auto mt-15 justi shadow-xl p-5 '>
    <div>
        <h1 className='text-3xl'>เข้าสู่ระบบ</h1>
    </div>
    <hr className='my-3'/>
    <form onSubmit={handleSubmit}>
        {error && (
            <div className="text-red-500 text-lg mb-2">
              <p>{error}</p>
            </div>
          )}
        <input type="email" onChange={(e) => setEmail(e.target.value)} className='border rounded-md w-full px-3 py-1 text-lg mb-4' placeholder='อีเมล' />
        <input type="password" onChange={(e) => setPassword(e.target.value)} className='border rounded-md w-full px-3 py-1 text-lg mb-4' placeholder='รหัสผ่าน' />
        <div className='flex justify-center mb-6 mt-3'>
        <button type='submit' className='cursor-pointer border rounded-md px-2 py-1 text-xl bg-green-600 text-white'>เข้าสู่ระบบ</button>
        </div>
    </form>

    <span className='text-center'>ยังไม่มีบัญชีผู้ใช้ ? <Link href="/register" className='text-blue-500 hover:underline'>สมัครสมาชิก</Link></span>
 
    </div>
    </Container>
  )
}

export default LoginPage
