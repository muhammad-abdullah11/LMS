import axios from "axios";
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../../Contexts/DataContext";
import { toast} from 'react-hot-toast'


function AdminCreateAnnouncement() {
  const { departments } = useContext(DataContext);
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    title: "",
    message: "",
    author: userId,
    department: "",
    expiresAt: "",
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.title || !formData.message || !formData.department || !formData.expiresAt) {
      toast.success("All fields are required!");
      setLoading(false);
      return;
    }

    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([key, value]) => fd.append(key, value));
      if (file) fd.append("attachment", file);

     const res = await axios.post("/api/v1/announcements/create-new",
                  fd,
            {
               headers: {
                    "Content-Type": "multipart/form-data",
                  Authorization: `Bearer ${token}`
          }});

      toast.success(res.data.message || "Announcement created!");
      navigate(-1);
    } catch (error) {
      console.error(error);
      toast.success("Failed to create announcement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-6 py-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-900">Create New Announcement</h2>

      <div className="max-w-xl bg-gray-100 border border-gray-300 rounded-lg p-6 shadow-sm">
        <form className="space-y-5" onSubmit={handleSubmit}>

          <div>
            <label className="block font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter announcement title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
              required
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">Message</label>
            <textarea
              name="message"
              placeholder="Enter announcement message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
              required
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">Department</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full px-3 py-2 border bg-white rounded-lg outline-none focus:ring focus:ring-indigo-300"
              required
            >
              <option value="">Select Department</option>
              {departments?.map((dep, idx) => (
                <option key={idx} value={dep.name}>{dep.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">Expires At</label>
            <input
              type="date"
              name="expiresAt"
              value={formData.expiresAt}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
              required
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">Attachment (optional)</label>
            <input
              type="file"
              onChange={handleFileChange}
              className="w-full px-3 py-2 border rounded-lg bg-white outline-none focus:ring focus:ring-indigo-300"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Announcement"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default AdminCreateAnnouncement;
