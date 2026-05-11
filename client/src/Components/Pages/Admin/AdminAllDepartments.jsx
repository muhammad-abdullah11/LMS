import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Typography, Button, Spin, Empty, Tag } from "antd";
import { toast } from "react-hot-toast";

const { Title } = Typography;

function AdminAllDepartments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [departId, setDepartId] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchAllDepartments = async () => {
    try {
      const res = await axios.get("/api/v1/departments/get-all-departments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDepartments(res.data?.departments || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load departments.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`/api/v1/departments/delete-department/${departId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(res.data.message);
      setOpenDeleteDialog(false);
      fetchAllDepartments();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete department.");
    }
  };

  useEffect(() => {
    fetchAllDepartments();
  }, []);

  return (
    <section className="px-4 py-6 w-full max-w-6xl mx-auto">
      <Title level={2} className="mb-6 text-center">
        All Departments
      </Title>

      {loading ? (
        <div className="flex justify-center py-10">
          <Spin size="large" tip="Loading departments..." />
        </div>
      ) : error ? (
        <p className="text-red-600 text-center">{error}</p>
      ) : departments.length === 0 ? (
        <Empty description="No departments available" className="py-10" />
      ) : (
        <div className="overflow-x-auto border rounded-lg shadow bg-white">
          <table className="min-w-[800px] w-full text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-3 border">Sr No</th>
                <th className="p-3 border">Department Name</th>
                <th className="p-3 border">Code</th>
                <th className="p-3 border">Total Courses</th>
                <th className="p-3 border">Total Students</th>
                <th className="p-3 border">Last Updated</th>
                <th className="p-3 border">Action</th>
              </tr>
            </thead>

            <tbody>
              {departments.map((dep, i) => (
                <tr key={dep._id} className="hover:bg-gray-50 transition border-b">
                  <td className="p-3 border">{i + 1}</td>
                  <td className="p-3 border font-semibold text-gray-800">{dep.name}</td>
                  <td className="p-3 border">{dep.code}</td>
                  <td className="p-3 border">
                    <Tag color="blue" className="font-semibold">{dep.courses?.length || 0}</Tag>
                  </td>
                  <td className="p-3 border">
                    <Tag color="green" className="font-semibold">{dep.enrolledStudents?.length || 0}</Tag>
                  </td>
                  <td className="p-3 border text-gray-600">
                    {new Date(dep.updatedAt).toLocaleDateString()}
                  </td>
                  <td className="p-3 border">
                    <div className="flex flex-wrap gap-2">
                      <Button type="primary" size="small" onClick={() => navigate(`/department/${dep._id}`)}>
                        View
                      </Button>
                      <Button type="default" size="small" style={{ backgroundColor: "#f59e0b", color: "white" }} onClick={() => navigate(`/edit-department/${dep._id}`)}>
                        Edit
                      </Button>
                      <Button type="primary" danger size="small" onClick={() => { setOpenDeleteDialog(true); setDepartId(dep._id); }}>
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {openDeleteDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-100 bg-opacity-50 z-50">
          <div className="bg-white w-full max-w-sm mx-4 p-6 rounded-xl shadow-xl animate-fadeIn">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Are you sure?</h2>
            <p className="text-gray-600 mb-6">
              Do you really want to delete this department? This action cannot be undone.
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

export default AdminAllDepartments;
