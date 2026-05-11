import React from 'react';
import { Card } from './AdminDashboard';
import { useNavigate } from 'react-router-dom';
import { CiUser } from "react-icons/ci";
import { FaUsers } from "react-icons/fa";
import { Typography } from 'antd';

const { Title } = Typography;

function AdminCourses() {
  const navigate = useNavigate();

  return (
    <section className="px-6 py-6">
      <Title level={3} className="mb-6 text-gray-900">
        Courses
      </Title>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Card 
          onclick={() => navigate("/create-course")} 
          icon={<CiUser />} 
          title="Create Course" 
        />

        <Card 
          onclick={() => navigate("/all-courses")} 
          icon={<FaUsers />} 
          title="See All Courses" 
        />
      </section>
    </section>
  );
}

export default AdminCourses;
