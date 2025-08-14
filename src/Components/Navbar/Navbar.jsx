import React from 'react'
import { Link } from 'react-router-dom'



const Navbar = () => {
  
    
  
  return (
    <div>
      <div className='flex bg-blue-500 m-[10px] rounded-xl p-[20px] list-none justify-between '>
        <p className='text-3xl'>Blog Post</p>
        <div className='flex items-center gap-8'>
            <Link to='/'><li>Home</li></Link>
            <Link to='/contact'><li>Contact</li></Link>
            <Link to='/blogs'><li>Blogs</li></Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar