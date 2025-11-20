import React from 'react'
import Link from 'next/link'

function SideNav() {
  return (
    <nav className='shadow-lg p-10 rounded-lg'>
      <ul>
        <li><Link className='block my-3 p-3  rounded-lg ' href="/admin">Dashboard</Link></li>
        <li><Link className='block my-3 p-3  rounded-lg ' href="/admin/user">User</Link></li>
        <li><Link className='block my-3 p-3  rounded-lg ' href="/admin/emp">Employee</Link></li>
        <li><Link className='block my-3 p-3  rounded-lg ' href="/admin/products">Product</Link></li>
      </ul>
    </nav>
  )
}

export default SideNav
