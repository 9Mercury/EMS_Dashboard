import React from 'react'

function Header() {
  return (
    <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-semibold'>Hello <br /> <span className='text-3xl font-semibold'>Yuvraj👋</span> </h1>
        <button className='bg-red-600 font-medium py-2 px-2 text-lg text-white rounded-sm'>Log out</button>
    </div>
  )
}

export default Header