import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast} from 'react-hot-toast'


const TeacherEditAssignment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(false);
  const [assignment, setAssignment] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    course: "",
    author: userId,
    dueDate: "",
    maxMarks: "",
    file: null,
    isPublic: true,
    typeSubmission: true,
    allowSubmissionsAfterDueDate: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, file: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key !== "file") data.append(key, formData[key]);
    });

    if (formData.file) {
      data.append("att", formData.file);
      data.append("fileName", formData.file.name);
    }

    try {
      await axios.put(`/api/v1/assignments/edit-assignment/${id}`, data,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      toast.success("Assignment updated successfully!");
      navigate(-1);
    } catch (err) {
      console.error(err);
      toast.success("Error updating assignment.");
    } finally {
      setLoading(false);
    }
  };

  const fetchAssignment = async () => {
    try {
      const res = await axios.get(`/api/v1/assignments/get-assignment/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      const a = res.data.assignment;
      setAssignment(a);

      setFormData({
        title: a.title || "",
        description: a.description || "",
        course: a.course?._id || "",
        author: userId,
        dueDate: a.dueDate?.split("T")[0] || "",
        maxMarks: a.maxMarks || "",
        file: null,
        isPublic: a.isPublic,
        typeSubmission: a.typeSubmission,
        allowSubmissionsAfterDueDate: a.allowSubmissionsAfterDueDate,
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAssignment();
  }, []);

  if (!assignment) return <p className="text-center mt-10">Loading...</p>;

  return (
   <div className="flex justify-center items-start min-h-screen bg-gray-50 py-10 px-4">
  <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-8 space-y-6">
    <h1 className="text-3xl font-bold text-gray-800 text-center">
      Edit Assignment
    </h1>

    <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-5">

      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
          placeholder="Enter assignment title"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className="mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter description (optional)"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Max Marks</label>
          <input
            type="number"
            name="maxMarks"
            value={formData.maxMarks}
            onChange={handleChange}
            className="mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:gap-6 mt-2">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isPublic"
            checked={formData.isPublic}
            onChange={handleChange}
            className="accent-indigo-500"
          />
          Public
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="allowSubmissionsAfterDueDate"
            checked={formData.allowSubmissionsAfterDueDate}
            onChange={handleChange}
            className="accent-indigo-500"
          />
          Allow Submissions After Due Date
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="typeSubmission"
            checked={formData.typeSubmission}
            onChange={handleChange}
            className="accent-indigo-500"
          />
          Type Submission
        </label>
      </div>

      <div className="flex flex-col mt-2">
        <label className="mb-1 font-medium text-gray-700">Attachment (optional)</label>
        <input
          type="file"
          onChange={handleFileChange}
          className="mt-1"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full py-3 rounded-lg font-semibold text-white transition-colors ${
          loading ? "bg-indigo-300" : "bg-indigo-500 hover:bg-indigo-600"
        }`}
      >
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </form>
  </div>
</div>

  );
};

export default TeacherEditAssignment;
