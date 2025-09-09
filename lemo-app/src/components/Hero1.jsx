import React from 'react'
import image from '../img/namad/Screenshot 2025-09-09 211832.png'
import { TiTick } from "react-icons/ti";
export default function Hero1() {
  return (
    <div dir='rtl' className=' flex justify-center items-center mt-20 gap-14'>
      <div>
              <img src={image} alt="screenshot" width={550} height={180} />
      </div>
      <div>
       <h1 className=' font-bold text-4xl mb-3'>انواع خدمات میزبانی وب؛ خرید هاست و</h1>
       <h1 className=' font-bold text-4xl mb-6'>دامنه و سرور</h1>
       <h1 className=' font-bold text-3xl'>میزبانی تخصصی ۶۰۰۰۰+ فروشگاه اینترنتی</h1>
       <h3 className=' text-gray-600 mt-6'>از تنوع سرویس‌های میزبانی وب (web hosting) تا بهینه‌ سازی سایت و مهاجرت رایگان، ما تمام</h3>
       <h3 className=' text-gray-600'>راه‌های منحصر به فرد رشد یک وب‌سایت نوپای وردپرسی تا یک فروشگاه بزرگ اینترنتی در بستر</h3>
       <h3 className=' text-gray-600 mb-6'>لیموهاست را طراحی کرده‌ایم.</h3>
       <ul dir='rtl' className=' flex gap-3'>
        <li className=' flex font-bold'><TiTick className=' mt-1 ml-1' />راه اندازی سریع و آسان</li>
        <li className=' flex font-bold'><TiTick  className=' mt-1 ml-1'/>گواهی SSL رایگان</li>
        <li className=' flex font-bold'><TiTick  className=' mt-1 ml-1'/>پشتیبانی همیشه آنلاین</li>
       </ul>
       <button className=' mr-3 ml-4 bg-black text-white px-4 py-3 mt-12 rounded-2xl font-bold hover:cursor-pointer'>خرید هاست</button>
       <button className=' px-4 py-3 rounded-2xl text-black font-bold border border-gray-300 hover:cursor-pointer'>مشاهده پلن هاستینگ</button>
      </div>
    </div>
  )
}
