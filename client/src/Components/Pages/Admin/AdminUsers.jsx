import React from 'react'
import { Card } from './AdminDashboard'
import { useNavigate } from 'react-router-dom'
import { CiUser } from "react-icons/ci";
import { FaUsers } from "react-icons/fa";

function AdminUsers() {
  const navigate = useNavigate();
  return (
    <section className='px-6 py-4'>
            <section className="grid grid-cols-4 gap-4 bg-gray-100 px-4 py-6 rounded-sm outline-1 outline-zinc-300">
      
              <Card onclick={() => navigate("/create-user")} icon={<CiUser />} title="Create user" />
              <Card onclick={() => navigate("/all-users")} icon={<FaUsers />} title="see all users" />
              
            </section>
      
    </section>
  )
}

export default AdminUsers