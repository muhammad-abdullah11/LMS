import React from 'react';
import { Card } from './AdminDashboard';
import { useNavigate } from 'react-router-dom';
import { CiUser } from "react-icons/ci";
import { GiBookshelf } from "react-icons/gi";
import { Typography } from 'antd';

const { Title } = Typography;

function AdminAnnouncements() {
  const navigate = useNavigate();

  return (
    <section className="px-6 py-6">
      <Title level={3} className="mb-6 text-gray-900">
        Announcements
      </Title>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Card 
          onclick={() => navigate("/create-announcement")} 
          icon={<CiUser />} 
          title="Create Announcement" 
        />

        <Card 
          onclick={() => navigate("/all-announcements")} 
          icon={<GiBookshelf />} 
          title="See All Announcements" 
        />
      </section>
    </section>
  );
}

export default AdminAnnouncements;
