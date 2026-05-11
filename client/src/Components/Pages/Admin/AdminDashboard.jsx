import React from "react";
import { CiUser } from "react-icons/ci";
import { FaChalkboardTeacher } from "react-icons/fa";
import { FcDepartment } from "react-icons/fc";
import { ImBooks } from "react-icons/im";
import { useNavigate } from "react-router-dom";
import { Card as AntCard, Typography } from "antd";

const { Title, Text } = Typography;

const Card = ({ icon, title, onclick }) => (
  <AntCard
    onClick={onclick}
    hoverable
    className="flex flex-col items-center justify-center text-center py-6 transition-shadow shadow-sm hover:shadow-lg cursor-pointer rounded-lg"
  >
    <span className="text-4xl text-gray-800 mb-3">{icon}</span>
    <Title level={5} className="text-gray-900">
      {title}
    </Title>
  </AntCard>
);

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <section className="px-6 py-6">
      <header className="mb-8">
        <Title level={2} className="font-mono text-gray-900">
          Admin Panel
        </Title>
        <Text type="secondary">You're an admin</Text>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <Card onclick={() => navigate("/user")} icon={<CiUser />} title="Users" />
        <Card onclick={() => navigate("/department")} icon={<FcDepartment />} title="Department" />
        <Card onclick={() => navigate("/course")} icon={<ImBooks />} title="Courses" />
        <Card onclick={() => navigate("/announcement")} icon={<FaChalkboardTeacher />} title="Announcement" />
      </section>
    </section>
  );
};

export default AdminDashboard;
export { Card };
