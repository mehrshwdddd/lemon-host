import React from 'react'
import image from '../img/home/Screenshot 2025-09-09 220908.png'
export default function Hero3() {
  return (
    <div dir='rtl' className=' flex justify-center items-center mt-32 gap-20'>
      <div>
       <h1 className=' font-bold text-2xl mb-3'>مزایای میزبانی وب به سبک لیموهاست</h1>
       <h1 className=' font-bold text-4xl mb-6'>امکاناتی که خیال کاربرا‌ن را راحت می‌کند</h1>
       <h3 className=' text-gray-600 mt-10'>فرقی ندارد که از لیموهاست دامنه بخرید یا انواع هاست و سرور؛ در هر صورت، تیمی قوی و</h3>
       <h3 className=' text-gray-600'>به‌روز، آمادۀ کمک به پیش‌برد اهداف آنلاین شما هستند.</h3>
      </div>
      <div>
      <img src={image} alt="screenshot" width={550} height={180} />
      </div>
    </div>
  )
}
