import { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast} from 'react-hot-toast'


const TeacherCreateAttachment = () => {
  const { id } = useParams();
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
    maxMarks: "",
    isPublic: true,
    typeSubmission: true,
    allowSubmissionsAfterDueDate: true,
    course: id,
    author: userId,
    file: null,
  });

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      file: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("courseId", id);
      data.append("author", formData.author);
      data.append("dueDate", formData.dueDate);
      data.append("maxMarks", formData.maxMarks);

      // Convert booleans to strings (some backends require this)
      data.append("isPublic", formData.isPublic ? "true" : "false");
      data.append(
        "allowSubmissionsAfterDueDate",
        formData.allowSubmissionsAfterDueDate ? "true" : "false"
      );
      data.append("typeSubmission", formData.typeSubmission ? "true" : "false");

      if (formData.file) {
        data.append("att", formData.file); // ensure backend expects 'att'
      }

      const res = await axios.post("/api/v1/attachment/create-new", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(res.data.message);
      navigate(-1);
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
      toast.success(err.response?.data?.message || "Failed to create assignment.");
    } finally {
      setLoading(false);
    }
  };

  return (
   <div className="flex justify-center items-start min-h-screen bg-gray-50 py-10 px-4">
  <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-8 space-y-6">
    <h1 className="text-3xl font-bold text-gray-800 text-center">
      New Assignment
    </h1>

    <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-5">

      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Title</label>
        <input
          type="text"
          name="title"
          required
          value={formData.title}
          onChange={handleChange}
          className="mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter assignment title"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Description</label>
        <textarea
          name="description"
          rows={4}
          value={formData.description}
          onChange={handleChange}
          className="mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter assignment description (optional)"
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
            placeholder="e.g. 10"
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
          name="att"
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
        {loading ? "Uploading..." : "Create Assignment"}
      </button>

    </form>
  </div>
</div>

  );
};

export default TeacherCreateAttachment;
