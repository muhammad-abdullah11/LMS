import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { DataContext } from "../../Contexts/DataContext";
import { Spin, Alert } from "antd";
import { toast} from 'react-hot-toast'


function AdminEditDepartment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { departments } = useContext(DataContext);
    const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);

  // Fetch department data by ID
  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        const res = await axios.get(`/api/v1/departments/get-department-by-id/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
          const { name, code, description } = res.data.department;
          setFormData({ name, code, description });
      } catch (err) {
        toast.error(err.message || "Failed to fetch department");
      } finally {
        setLoading(false);
      }
    };

    fetchDepartment();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitLoading(true);
      const res = await axios.put(`/api/v1/departments/edit-department/${id}`, formData,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      toast.success(res.data.message);
      navigate(-1); // Go back to previous page
    } catch (err) {
      toast.success(err?.response?.data?.message || "Failed to update department");
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <Spin size="large" />
      </div>
    );


  return (
    <section className="px-6 py-10 flex justify-center bg-gray-50 min-h-screen">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Edit Department
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Department Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Computer Science"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Department Code
            </label>
            <input
              type="text"
              name="code"
              placeholder="e.g. CS, BBA, BSSE"
              value={formData.code}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <h4 className="text-red-500">
              {departments?.some((d) => d.code === formData.code && d._id !== id)
                ? "Department code must be unique*"
                : ""}
            </h4>
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Description (Optional)
            </label>
                <textarea
              name="description"
              placeholder="Short description..."
              rows="3"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg shadow-sm resize-none focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium shadow-md transition"
          >
            {submitLoading ? "Updating..." : "Update Department"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default AdminEditDepartment;
