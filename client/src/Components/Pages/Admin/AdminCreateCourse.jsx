import axios from "axios";
import React, { useState,useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../../Contexts/DataContext";
import { toast} from 'react-hot-toast'


function AdminCreateCourse() {

  const {courses,departments} = useContext(DataContext);
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    courseCode: "",
    description: "",
    departmentName: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    
    if(courses?.some(u => u.title === formData?.title) || courses?.some(u => u.courseCode === formData?.courseCode)){
      toast.success("Course title or code always be unique")
      setLoading(false)
      return 0;
    }
    

    try {
      const res = await axios.post("/api/v1/courses/add-course", formData,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      toast.success(res.data.message);
      navigate(-1);
    } catch (error) {
      console.error(error);
      toast.success("Failed to create course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-6 py-6">
      <h2 className="font-bold text-3xl text-gray-900 mb-6">
        Create New Course
      </h2>

      <div className="bg-gray-100 border border-gray-300 rounded-lg p-6 max-w-xl shadow-sm">
        <form className="space-y-5" method="POST" onSubmit={handleSubmit}>
          
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Course Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter course name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Course Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter course title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
            />
            <h4 className="text-red-500">
            {courses?.some(u => u.title === formData?.title)
                ? "Course Title already exists*"
                 : ""}
            </h4>

          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Course Code
            </label>
            <input
              type="text"
              name="courseCode"
              placeholder="e.g., CS101"
              value={formData.courseCode}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
            />
            <h4 className="text-red-500">
            {courses?.some(u => u.courseCode === formData?.courseCode)
                ? "Course Code already exists*"
                 : ""}
            </h4>

          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Department Name
            </label>
            <select
              name="departmentName"
              value={formData.departmentName}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg bg-white outline-none focus:ring focus:ring-indigo-300"
            >
              <option value="">Select Department</option>
            {departments?.map((item,i)=>(
              <option value={item?.name} key={i}>{item?.name}</option>
            ))}
            </select>
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter course description"
              rows={4}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Course"}
          </button>

        </form>
      </div>
    </section>
  );
}

export default AdminCreateCourse;
