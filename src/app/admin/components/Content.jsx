import React from 'react'
import { FaUsers } from "react-icons/fa";
import { FaRedhat } from "react-icons/fa";
function Content({totalUsersData, totalProductsData,totalempsData}) {
  return (
    <div className='px-10 rounded-lg'>
      <div className='flex'>
        <div className='shadow-lg w-[300px] m-3 p-10 rounded-lg' >
            <h3 className='flex items-center'><FaUsers className='mr-2'/>จำนวนบัญชีผู้ใช้ทั้งหมด</h3>
            <p className='text-5xl mt-10'>{totalUsersData ? totalUsersData.length : 0}</p>
        </div>
        <div className='shadow-lg w-[300px] m-3 p-10 rounded-lg' >
            <h3 className='flex items-center'><FaUsers className='mr-2'/>จำนวนพนักงานทั้งหมด</h3>
            <p className='text-5xl mt-10'>{totalempsData?.length}</p>
        </div>
        <div className='shadow-lg w-[300px] m-3 p-10 rounded-lg' >
            <h3 className='flex items-center'><FaRedhat  className='mr-2'/>จำนวนสินค้าทั้งหมด</h3>
            <p className='text-5xl mt-10'>{totalProductsData?.length}</p>
        </div>
      </div>
    </div>
  )
}

export default Content
