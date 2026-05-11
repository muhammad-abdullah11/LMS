import axios from "axios";
import React, { useState,useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../../Contexts/DataContext";
import { toast} from 'react-hot-toast'


function AdminCreateDepartment() {
  
  const { departments} = useContext(DataContext);
    const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    if(departments?.some(u => u.code === formData?.code)){
      toast.success("Department Code always be unique")
      setLoading(false)
        return 0;
      }
    

    try {
      const res = await axios.post("/api/v1/departments/create-department", formData,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      toast.success(res.data.message);
      navigate(-1);
    } catch (error) {
      toast.success(error?.response?.data?.message || "Failed to create department");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-6 py-10 flex justify-center">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Create Department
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
              placeholder="e.g. BSCS, BBA, MSCS"
              value={formData.code}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <h4 className="text-red-500">
            {departments?.some(u => u.code === formData?.code)
                ? "Course Title already exists*"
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
            {loading ? "Creating..." : "Create Department"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default AdminCreateDepartment;
