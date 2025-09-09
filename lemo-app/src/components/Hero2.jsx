import { useState } from "react";

export default function Hero2() {
  const [location, setLocation] = useState("foreign");

  const plans = {
    foreign: [
      {
        title: "سرور اختصاصی",
        desc: "مخصوص برنامه‌های تجاری بزرگ",
        price: "۴,۴۹۰",
        btn: "اجاره سرور اختصاصی",
      },
      {
        title: "خرید هاست ووکامرس",
        desc: "ایمن و سریع بفروشید",
        price: "۳۹۰",
        btn: "خرید هاست ووکامرس",
      },
      {
        title: "خرید هاست وردپرس",
        desc: "مخصوص سایت‌های نسبتا پر بازدید",
        price: "۲۴۹",
        btn: "خرید هاست وردپرس",
      },
      {
        title: "خرید هاست",
        desc: "انواع خدمات اشتراکی میزبانی وب",
        price: "۸۳",
        btn: "خرید هاست اشتراکی",
      },
    ],
    iran: [
      {
        title: "سرور اختصاصی",
        desc: "مخصوص برنامه‌های تجاری بزرگ",
        price: "۵,۹۰۰",
        btn: "اجاره سرور اختصاصی",
      },
      {
        title: "خرید هاست ووکامرس",
        desc: "ایمن و سریع بفروشید",
        price: "۵۴۰",
        btn: "خرید هاست ووکامرس",
      },
      {
        title: "خرید هاست وردپرس",
        desc: "مخصوص سایت‌های نسبتا پر بازدید",
        price: "۲۸۹",
        btn: "خرید هاست وردپرس",
      },
      {
        title: "خرید هاست",
        desc: "انواع خدمات اشتراکی میزبانی وب",
        price: "۱۲۵",
        btn: "خرید هاست اشتراکی",
      },
    ],
  };

  return (
    <div  className="w-full py-12 bg-green-100 flex flex-col items-center mt-10">
      <h2 className="text-4xl font-bold mb-8 flex items-start">سرویس‌های میزبانی وب لیموهاست</h2>
      <div className="flex items-center mb-10 bg-white rounded-full shadow-md overflow-hidden">
        <button
          className={`px-8 py-2 text-sm font-medium rounded-2xl ${
            location === "iran" ? "bg-green-200" : "bg-black text-white"
          }`}
          onClick={() => setLocation("iran")}
        >
          ایران
        </button>
        <button
          className={`px-6 py-2 text-sm font-medium ${
            location === "foreign" ? "bg-green-200" :  "bg-black text-white"
          }`}
          onClick={() => setLocation("foreign")}
        >
          خارج
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl w-full px-6 hover:shadow-2xl">
        {plans[location].map((plan, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center"
          >
            <h3 className="font-bold text-xl text-right mb-2">{plan.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{plan.desc}</p>
            <p className="text-2xl font-extrabold mb-6">
              شروع قیمت از {plan.price} هزار تومان
            </p>
            <button className="bg-green-200 px-4 py-2 rounded-md ">
              {plan.btn}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

