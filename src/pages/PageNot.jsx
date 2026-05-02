import React from 'react'
import { TbError404 } from "react-icons/tb";
import { FaSadCry } from "react-icons/fa";
const PageNot = () => {
  return (
    <div className='felx flex-col justify-center w-screen h-screen'>
      <p className='text-5xl font-semibold text-center w-auto mb-5 text-red-500 flex items-center justify-center gap-2'><FaSadCry/> Sorry! </p>
    <p className='text-5xl font-semibold flex items-center justify-center gap-2 text-center w-auto text-green-800'>PAGE NOT FOUND <TbError404/></p>
    </div>
  )
}

export default PageNot
