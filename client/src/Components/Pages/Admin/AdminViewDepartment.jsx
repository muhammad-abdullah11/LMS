import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Table, Card, Spin, Alert } from "antd";

function AdminViewDepartment() {
  const { id } = useParams();
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `/api/v1/departments/get-department-by-id/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (response.data.success) {
          setDepartment(response.data.department);
        } else {
          setError(response.data.message || "Failed to fetch department");
        }
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchDepartment();
  }, [id, token]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <Spin size="large" tip="Loading department..." />
      </div>
    );
  }

  if (error) return <Alert type="error" message={error} className="m-4" />;
  if (!department)
    return <Alert type="warning" message="No department found" className="m-4" />;

  const courseColumns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Code", dataIndex: "courseCode", key: "courseCode" },
    { title: "Description", dataIndex: "description", key: "description" },
  ];

  const studentColumns = [
    { title: "Full Name", dataIndex: "fullName", key: "fullName" },
    { title: "Email", dataIndex: "email", key: "email" },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 bg-gray-50 min-h-screen">
      <Card className="shadow-md rounded-xl hover:shadow-lg transition-all duration-300">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {department.name} Department
            </h1>
            <p className="text-gray-600 italic mb-2">
              {department.description || "No description provided"}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Code:</span> {department.code}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Created At:</span>{" "}
              {new Date(department.createdAt).toLocaleDateString()}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Updated At:</span>{" "}
              {new Date(department.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </Card>

      <Card className="shadow-md rounded-xl hover:shadow-lg transition-all duration-300">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Courses</h2>
        <div className="overflow-x-auto">
          <Table
            columns={courseColumns}
            dataSource={department.courses || []}
            rowKey={(record) => record.courseCode}
            pagination={false}
            scroll={{ x: 800 }}
            className="rounded-lg"
          />
        </div>
      </Card>

      <Card className="shadow-md rounded-xl hover:shadow-lg transition-all duration-300">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Enrolled Students ({department.enrolledStudents?.length || 0})
        </h2>
        <div className="overflow-x-auto">
          <Table
            columns={studentColumns}
            dataSource={department.enrolledStudents || []}
            rowKey={(record) => record.email}
            pagination={{ pageSize: 5 }}
            scroll={{ x: 600 }}
            className="rounded-lg"
          />
        </div>
      </Card>
    </div>
  );
}

export default AdminViewDepartment;
