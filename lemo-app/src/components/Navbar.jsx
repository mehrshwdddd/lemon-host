import React from 'react'
import logo from '../img/logo/Logo.svg'
import { IoIosArrowDown } from "react-icons/io";
export default function Navbar() {
  return (
    <div dir='rtl' className=' flex justify-around border-b border-b-gray-200 p-6 sticky'>
      <div>
         <img className=' mt-2 hover:cursor-pointer' src={logo} alt="logo" width={150} height={150} />
      </div>
      <div>
        <ul className=' flex gap-8 mt-3' dir='rtl'>
            <li className=' flex text-sm font-semibold hover:cursor-pointer'>هاست<IoIosArrowDown className=' mt-1.5 mr-1' /></li>
            <li className=' flex text-sm font-semibold hover:cursor-pointer'>ثبت و خرید دامنه<IoIosArrowDown className=' mt-1.5 mr-1'/></li>
            <li className=' flex text-sm font-semibold hover:cursor-pointer'>سرور<IoIosArrowDown className=' mt-1.5 mr-1'/></li>
            <li className=' flex text-sm font-semibold hover:cursor-pointerv'>خدمات Devopes<IoIosArrowDown className=' mt-1.5 mr-1'/></li>
            <li className=' flex text-sm font-semibold hover:cursor-pointer '>همکاری با ما<IoIosArrowDown className=' mt-1.5 mr-1'/></li>
            <li className=' flex text-sm font-semibold hover:cursor-pointer'>درباره ما<IoIosArrowDown className=' mt-1.5 mr-1'/></li>
            <li className=' flex text-sm font-semibold hover:cursor-pointer'>اکادمی لیمو<IoIosArrowDown className=' mt-1.5 mr-1'/></li>
        </ul>
      </div>
      <div>
        <button className=' p-3 border border-gray-500 rounded-2xl font-bold hover:cursor-pointer'>ورود/ثبت نام</button>
      </div>
    </div>
  )
}
