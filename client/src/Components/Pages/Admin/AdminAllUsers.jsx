import axios from "axios";
import React, { useEffect, useState } from "react";
import { Table, Button, Typography, Spin, Empty, Tag } from "antd";

const { Title, Text } = Typography;

function AdminAllUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchAllUsers = async () => {
    try {
      const res = await axios.get("/api/v1/user/get-all--users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data?.users || []);
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllUsers();
  }, []);

  const getRoleColor = (role) => {
    switch (role?.toLowerCase()) {
      case "admin":
        return "red";
      case "teacher":
        return "blue";
      case "student":
        return "green";
      default:
        return "gray";
    }
  };

  const columns = [
    {
      title: "Sr No",
      render: (_, __, index) => index + 1,
      width: 80,
    },
    {
      title: "Full Name",
      dataIndex: "fullName",
      key: "fullName",
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Semester",
      dataIndex: "semester",
      key: "semester",
      render: (text) => text || "-",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role) => <Tag color={getRoleColor(role)}>{role}</Tag>,
    },
    {
      title: "Department",
      key: "department",
      render: (_, record) => record?.department?.name || "-",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex flex-wrap gap-2">
          <Button type="primary" danger size="small">
            Delete
          </Button>
          <Button type="default" size="small">
            Update
          </Button>
        </div>
      ),
    },
  ];

  return (
    <section className="px-4 py-6 w-full max-w-6xl mx-auto">
      <Title level={2} className="mb-4 text-center">
        All Users
      </Title>

      {loading ? (
        <div className="flex justify-center py-10">
          <Spin size="large" />
        </div>
      ) : users.length === 0 ? (
        <Empty description="No users available" className="py-10" />
      ) : (
        <div className="overflow-x-auto rounded-lg shadow">
          <Table
            columns={columns}
            dataSource={users}
            rowKey={(record) => record._id}
            pagination={{ pageSize: 5 }}
            bordered
            scroll={{ x: 900 }}
            className="min-w-full"
          />
        </div>
      )}
    </section>
  );
}

export default AdminAllUsers;
