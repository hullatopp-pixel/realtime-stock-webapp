
import React from "react";

const productList = [
  {
    name: "ปลาไข่",
    stock: 12.5,
    salePrice: 150,
    icon: "🐟"
  },
  {
    name: "ไก่ชิ้น",
    stock: 10,
    salePrice: 130,
    icon: "🍗"
  },
  {
    name: "คุกกี้ 5 สี",
    stock: 5,
    salePrice: 95,
    icon: "🍪"
  }
];

export default function PublicStockPage() {
  return (
    <div className="min-h-screen bg-blue-50 p-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          📦 สินค้าในสต็อก - Asyourwish
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {productList.map((item, index) => (
            <div key={index} className="p-4 bg-white rounded-2xl shadow hover:shadow-lg transition">
              <div className="text-5xl mb-2">{item.icon}</div>
              <div className="text-xl font-semibold text-gray-800">{item.name}</div>
              <div className="text-sm text-gray-600">คงเหลือ: {item.stock} kg</div>
              <div className="text-blue-600 font-bold text-lg">
                ฿{item.salePrice.toFixed(2)} / kg
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center text-gray-600 text-sm">
          <div className="font-semibold mb-1">บัญชีร้านค้า</div>
          <div>🏦 Bank of China</div>
          <div>Asyourwish.co.,ltd</div>
          <div>บัญชี: 100-000-3-0132852-9</div>
        </div>
      </div>
    </div>
  );
}
