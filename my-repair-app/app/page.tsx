'use client'
import { useState } from 'react'

export default function RepairPage() {
  const [formData, setFormData] = useState({ name: '', issue: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    alert(`รับเรื่องแล้วคุณ ${formData.name}! (เดี๋ยวเราจะเชื่อม Database กันต่อ)`)
    // เดี๋ยวเราจะมาเขียน fetch เพื่อส่งค่าไปเก็บใน Vercel Postgres กัน
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="max-w-md w-full bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">🛠️ แจ้งซ่อม IT</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">ชื่อผู้แจ้ง</label>
            <input 
              required
              type="text" 
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="กรอกชื่อของคุณ"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">อาการเสีย / รายละเอียด</label>
            <textarea 
              required
              rows={4}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="ระบุปัญหาที่พบ..."
              onChange={(e) => setFormData({...formData, issue: e.target.value})}
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition duration-200"
          >
            ส่งข้อมูลแจ้งซ่อม
          </button>
        </form>
      </div>
    </div>
  )
}