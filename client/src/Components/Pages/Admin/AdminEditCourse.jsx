import axios from "axios";
import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DataContext } from "../../Contexts/DataContext";
import { toast } from 'react-hot-toast'


function AdminEditCourse() {

  const { instructors, departments } = useContext(DataContext);
  const [course, setCourse] = useState(null);
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    courseCode: "",
    description: "",
    departmentName: "",
  });
  const [activeCourse, setActiveCourse] = useState({
    title: "",
    semester: "1",
    instructor: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`/api/v1/courses/get-course/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const courseData = res.data.course;
      setCourse(courseData);

      setFormData({
        name: courseData.name || "",
        title: courseData.title || "",
        courseCode: courseData.courseCode || "",
        description: courseData.description || "",
        departmentName: courseData.departmentName || "",
      });

      setActiveCourse({
        title: courseData.title || "",
        semester: "1",
        instructor: courseData.instructor?.email || "",
      });
    } catch (err) {
      console.error(err);
      setError("Failed to fetch course data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const handleChange = (e, isActive = false) => {
    const { name, value } = e.target;
    if (isActive) {
      setActiveCourse((prev) => ({ ...prev, [name]: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.put(`/api/v1/courses/edit-course/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success(res.data.message);
      navigate(-1);
    } catch (err) {
      console.error(err);
      setError("Failed to update course.");
    } finally {
      setLoading(false);
    }
  };

  const handleActiveSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    if (!instructors?.some(u => u.email === activeCourse?.instructor)) {
      toast.success("instructor email not found")
      setLoading(false);
      return 0;
    }
    try {
      const res = await axios.put("/api/v1/courses/active-course", activeCourse, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success(res.data.message);
      navigate(-1);
    } catch (err) {
      console.error(err);
      setError("Failed to activate course.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !course) return <p className="p-6">Loading course...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <section className="px-6 py-6 flex flex-wrap gap-6 w-full">
      <section className="flex-1 min-w-[300px]">
        <h2 className="font-bold text-3xl text-gray-900 mb-6">Edit Course</h2>

        <div className="bg-gray-100 border border-gray-300 rounded-lg p-6 shadow-sm">
          <form className="space-y-5" onSubmit={handleSubmit}>
            {[
              { label: "Course Name", name: "name", type: "text" },
              { label: "Course Title", name: "title", type: "text" },
              { label: "Course Code", name: "courseCode", type: "text" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block font-medium text-gray-700 mb-1">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={`Enter ${field.label}`}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg outline-none focus:ring"
                />

              </div>
            ))}

            <div>
              <label className="block font-medium text-gray-700 mb-1">Department Name</label>
              <select
                name="departmentName"
                value={formData.departmentName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-lg bg-white outline-none focus:ring"
              >
                <option value="">Select Department</option>
                {departments?.map((item, i) => (
                  <option value={item?.name} key={i}>{item?.name}</option>
                ))}

              </select>
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full px-3 py-2 border rounded-lg outline-none focus:ring"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Course"}
            </button>
          </form>
        </div>
      </section>

      <section className="flex-1 min-w-[300px]">
        <h2 className="font-bold text-3xl text-gray-900 mb-6">Course Status</h2>

        {course?.isActive ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md space-y-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              {course.name} ({course.title})
            </h2>

            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
              <span className="text-gray-700 font-medium">Course Status:</span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${course.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}
              >
                {course.isActive ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <h3 className="text-gray-700 font-medium">Instructor</h3>
              <p className="text-gray-900 font-semibold">{course.instructor?.fullName}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-800 font-semibold">Total Students</h3>
                <span className="text-lg font-bold text-indigo-600">
                  {course.enrolledStudents?.length || 0}
                </span>
              </div>

              <ul className="mt-3 space-y-2">
                {course.enrolledStudents?.map((stu) => (
                  <li
                    key={stu._id}
                    className="p-2 bg-white border rounded-lg text-gray-700 shadow-sm"
                  >
                    {stu.fullName}
                    <p className="text-sm text-gray-500">{stu.email}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="bg-gray-100 border border-gray-300 rounded-lg p-6 shadow-sm">
            <form className="space-y-5" onSubmit={handleActiveSubmit}>
              <div>
                <label className="block font-medium text-gray-700 mb-1">Course Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter course title"
                  value={activeCourse.title}
                  onChange={(e) => handleChange(e, true)}
                  required
                  className="w-full px-3 py-2 border rounded-lg outline-none focus:ring"
                />
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-1">Assign to Semester</label>
                <select
                  name="semester"
                  value={activeCourse.semester}
                  onChange={(e) => handleChange(e, true)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  {Array.from({ length: 8 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i === 0 ? "st" : i === 1 ? "nd" : i === 2 ? "rd" : "th"} Semester
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-1">Instructor Email</label>
                <input
                  type="email"
                  name="instructor"
                  placeholder="Enter instructor email"
                  value={activeCourse.instructor}
                  onChange={(e) => handleChange(e, true)}
                  required
                  className="w-full px-3 py-2 border rounded-lg outline-none focus:ring"
                />
                {!instructors?.some(u => u.email == activeCourse?.instructor) &&
                  <span className="text-red-600 text-sm">User with email does not exist*</span>
                }

              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition disabled:opacity-50"
              >
                {loading ? "Activating..." : "Activate Course"}
              </button>
            </form>
          </div>
        )}
      </section>
    </section>
  );
}

export default AdminEditCourse;
