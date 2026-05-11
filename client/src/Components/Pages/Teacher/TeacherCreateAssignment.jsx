import { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from 'react-hot-toast'


const TeacherCreateAssignment = () => {
  const { id } = useParams();
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    course: id,
    author: userId,
    dueDate: "",
    maxMarks: "",
    file: null,
    isPublic: true,
    typeSubmission: true,
    allowSubmissionsAfterDueDate: true,

  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, file: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("course", formData.course);
    data.append("author", formData.author);
    data.append("dueDate", formData.dueDate);
    data.append("maxMarks", formData.maxMarks);
    data.append("isPublic", formData.isPublic);
    data.append("allowSubmissionsAfterDueDate", formData.allowSubmissionsAfterDueDate);
    data.append("typeSubmission", formData.typeSubmission);

    if (formData.file) {
      data.append("att", formData.file);
      data.append("fileName", formData.file.name);
    }

    try {
      const res = await axios.post("/api/v1/assignments/create-new", data, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      console.log("Assignment created:", res.data);
      toast.success("Assignment created successfully!");
    } catch (err) {
      console.error("Error creating assignment:", err);
      toast.success("Failed to create assignment. Try again.");
    } finally {
      setLoading(false);
      navigate(-1)
    }
  };

  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-50 py-10 px-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-8 space-y-6">
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          New Assignment
        </h1>
        <p className="text-gray-600 text-center">
          Fill out the details and attach any files if needed
        </p>

        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          className="space-y-5"
        >
          <div className="flex flex-col">
            <label htmlFor="title" className="mb-1 font-medium text-gray-700">
              Title
            </label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter assignment title"
              className="mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="description" className="mb-1 font-medium text-gray-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the assignment"
              rows={4}
              className="mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label htmlFor="dueDate" className="mb-1 font-medium text-gray-700">
                Due Date
              </label>
              <input
                id="dueDate"
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="maxMarks" className="mb-1 font-medium text-gray-700">
                Max Marks
              </label>
              <input
                id="maxMarks"
                type="number"
                name="maxMarks"
                value={formData.maxMarks}
                onChange={handleChange}
                placeholder="e.g., 10"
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
              Allow After Due Date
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

          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Attachment</label>
            <label className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg h-24 cursor-pointer hover:border-indigo-500 hover:bg-gray-50 transition">
              <input
                type="file"
                name="attac"
                onChange={handleFileChange}
                className="hidden"
              />
              <span className="text-gray-500">Click or drag file to upload</span>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-colors
          ${loading ? "bg-indigo-300 cursor-not-allowed" : "bg-indigo-500 hover:bg-indigo-600"}
        `}
          >
            {loading ? (
              <div className="flex justify-center items-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Uploading...
              </div>
            ) : (
              "Create Assignment"
            )}
          </button>
        </form>
      </div>
    </div>

  );
};

export default TeacherCreateAssignment;
