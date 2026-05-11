import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Typography, Button, Spin, Empty, Tag, Table } from "antd";
import { toast } from "react-hot-toast";
const { Title } = Typography;

function AdminAllCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [departId, setDepartId] = useState(null);
    

  // Fetch all courses
  const fetchAllCourses = async () => {
    try {
      const res = await axios.get("/api/v1/courses/get-all-courses", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCourses(res.data?.courses || []);
    } catch (error) {
      console.error("Failed to load courses:", error);
    } finally {
      setLoading(false);
    }
  };

   const handleDelete = async () => {
      try {
        const res = await axios.delete(`/api/v1/courses/delete/${departId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success(res.data.message);
        setOpenDeleteDialog(false);
        fetchAllCourses();
      } catch (err) {
        console.error(err);
        toast.error("Failed to delete department.");
      }
    };

  useEffect(() => {
    fetchAllCourses();
  }, []);

  const getStatusColor = (isActive) => (isActive ? "green" : "volcano");

  const tableData = courses.map((course, i) => ({
    key: course._id,
    srNo: i + 1,
    name: course.name,
    title: course.title,
    code: course.courseCode || "-",
    description: course.description || "-",
    department: course?.department?.name || "-",
    status: course.isActive ? "Active" : "Inactive",
    isActive: course.isActive,
    courseId: course._id,
  }));

  const columns = [
    { title: "Sr No", dataIndex: "srNo", key: "srNo", width: 70 },
    { title: "Course Name", dataIndex: "name", key: "name", render: text => <strong>{text}</strong> },
    { title: "Course Title", dataIndex: "title", key: "title" },
    { title: "Course Code", dataIndex: "code", key: "code" },
    { title: "Description", dataIndex: "description", key: "description" },
    { title: "Department", dataIndex: "department", key: "department" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (_, record) => (
        <Tag color={getStatusColor(record.isActive)} className="font-semibold">
          {record.status}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "action",
      render: (_, record) => (
        <div className="flex flex-wrap gap-2">
          <Button type="primary" danger size="small"onClick={() => { setOpenDeleteDialog(true); setDepartId(record.courseId); }}>
            Delete
          </Button>
          <Button type="primary" size="small" onClick={() => navigate(`/course/${record.courseId}`)}>
            View
          </Button>
          <Button type="default" size="small" onClick={() => navigate(`/edit-course/${record.courseId}`)}>
            Update
          </Button>
        </div>
      ),
    },
  ];

  return (
    <section className="px-4 py-6 w-full max-w-6xl mx-auto">
      <Title level={2} className="mb-6 text-center">
        All Courses
      </Title>

      {loading ? (
        <div className="flex justify-center py-10">
          <Spin size="large" tip="Loading courses..." />
        </div>
      ) : courses.length === 0 ? (
        <Empty description="No courses available" className="py-10" />
      ) : (
        <Table
          dataSource={tableData}
          columns={columns}
          pagination={{ pageSize: 5 }}
          bordered
          scroll={{ x: 900 }}
          rowClassName="hover:bg-gray-50 transition"
          className="shadow-lg rounded-lg overflow-hidden"
        />
      )}

        {openDeleteDialog && (
              <div className="fixed inset-0 flex items-center justify-center bg-gray-100 bg-opacity-50 z-50">
                <div className="bg-white w-full max-w-sm mx-4 p-6 rounded-xl shadow-xl animate-fadeIn">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Are you sure?</h2>
                  <p className="text-gray-600 mb-6">
                    Do you really want to delete this Course? This action cannot be undone.
                  </p>
                  <div className="flex justify-end gap-3">
                    <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
                    <Button type="primary" danger onClick={handleDelete}>Delete</Button>
                  </div>
                </div>
              </div>
            )}
    </section>

    
  );
}

export default AdminAllCourses;
