import React from 'react'
import { Outlet, Link } from 'react-router-dom'
 
  

const Layout = () => {
  
  return (
    <>
      <nav className='flex items-center border-b border-b-gray-200 px-[60px] py-[12px] gap-[5px]'>
        <Link to="/">Home</Link>

        <Link to="/info">Info</Link>

        <Link to="/table">Table</Link>
      </nav>
      <br />
      <br />
      <br />
      <div className='bottomPages p-[60px]'>
        <Outlet/>
      </div>
      
    </>
  )
}

export default Layout
