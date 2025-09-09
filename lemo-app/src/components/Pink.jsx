import React from 'react'
import image from '../img/home/011.webp'
export default function Pink() {
  return (
    <div className='bg-[#ece2fd] mb-14'>
    <div dir='rtl' className=' mt-15 bg-[#ece2fd] flex items-center justify-center'>
      <div>
        <img className=' px-10 py-12 rounded-4xl' src={image} alt="image" width={600} height={200} />
      </div>
      <div>
        <h1 className=' text-2xl font-bold mb-2'>پشتیبانی لیموهاست</h1>
        <h1  className=' text-4xl font-bold mb-8'>حرفه‌ای‌ترین‌ها هم گاهی لحظات سختی دارند…</h1>
        <h1 className=' text-gray-600'>ممکن است در مدیریت وردپرس با مسائل و چالش‌هایی روبه‌رو شوید که حل آن به بررسی و نظر</h1>
        <h1 className=' text-gray-600'>فنی حرفه‌ای‌ها نیاز داشته‌باشد. اگر چنین مهارتی در تیم شما نیست، همیشه می‌توانید روی</h1>
        <h1 className=' text-gray-600'>سیستم پشتیبانی لیمو‌هاست حساب کنید. پشتیبانی در لیمو‌ یک ماموریت حیاتی است؛ ما در تمام</h1>
        <h1 className=' text-gray-600' >ساعات شبانه‌روز و در تمام روزهای سال کار می‌کنیم تا مطمئن شویم خدمات میزبانی وب برای</h1>
        <h1 className=' text-gray-600'>سایت‌ها بی‌نقص پیش می‌رود.</h1>
      </div>
    </div>
    <div dir='rtl' className=' flex mt-8 justify-center items-center gap-32 mb-10'>
     <div>
        <h1 className=' font-bold mb-1'>تیم چند مهارتی و حرفه‌ای</h1>
        <h1>مدیریت مسائل کوچک تا چالش های اساسی</h1>
     </div>
         <div>
        <h1  className=' font-bold mb-1'>تیم چند مهارتی و حرفه‌ای</h1>
        <h1>مدیریت مسائل کوچک تا چالش های اساسی</h1>
     </div>
         <div>
        <h1  className=' font-bold mb-1'>تیم چند مهارتی و حرفه‌ای</h1>
        <h1>مدیریت مسائل کوچک تا چالش های اساسی</h1>
     </div>
    </div>
    </div>
  )
}
