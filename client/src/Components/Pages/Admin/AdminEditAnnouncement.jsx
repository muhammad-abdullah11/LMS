import axios from "axios";
import React, { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DataContext } from "../../Contexts/DataContext";
import { toast} from 'react-hot-toast'


function AdminEditAnnouncement() {
  const { departments } = useContext(DataContext);
  const { id } = useParams();
  const navigate = useNavigate();
    const userId = localStorage.getItem("userId")
  const token = localStorage.getItem("token");

    const [formData, setFormData] = useState({
    title: "",
    message: "",
    author: "",
    department: "",
    expiresAt: "",
    fileName: ""
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);

  // ------------------ FETCH ANNOUNCEMENT BY ID ------------------
  useEffect(() => {
    async function fetchAnnouncement() {
      try {
        const res = await axios.get(
          `/api/v1/announcements/get-announcement/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
        );

        const a = res.data.announcement;

        setFormData({
          title: a.title,
          message: a.message,
          author: a.author,
          department: a.department?.name || "",
          expiresAt: a.expiresAt?.slice(0, 10) || "",
          fileName: a.attachments?.filename || ""
        });

        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
        toast.success("Failed to load announcement");
      }
    }

    fetchAnnouncement();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    setFile(f);

    if (f) {
      setFormData((prev) => ({
        ...prev,
        fileName: f.name
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBtnLoading(true);
    const data = new FormData();
data.append("title", formData.title);
data.append("message", formData.message);
data.append("author", userId);
data.append("department", formData.department);
data.append("expiresAt", formData.expiresAt);

if (file) {
    data.append("attachment", file);
    data.append("fileName", file.name);
}

    try {
      const res = await axios.put(
        `/api/v1/announcements/edit-announcement/${id}`,
        data,
        {
          headers: { "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`
           }
        }
      );
      toast.success(res.data.message)
      navigate(-1);
    } catch (err) {
      console.error(err);
      toast.success("Failed to update announcement");
    } finally {
      setBtnLoading(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <section className="px-6 py-6">
      <h2 className="font-bold text-3xl text-gray-900 mb-6">
        Edit Announcement
      </h2>

      <div className="bg-gray-100 border border-gray-300 rounded-lg p-6 max-w-xl shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Announcement Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Enter message"
              rows={4}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
            ></textarea>
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Author
            </label>
            <input
              type="text"
              name="author"
              placeholder="Enter author name"
              value={formData.author}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Department
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg bg-white outline-none focus:ring focus:ring-indigo-300"
            >
              <option value="">Select Department</option>
              {departments?.map((item, i) => (
                <option value={item?.name} key={i}>
                  {item?.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Expires At
            </label>
            <input
              type="date"
              name="expiresAt"
              value={formData.expiresAt}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring focus:ring-indigo-300"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Attachment (optional)
            </label>

            <input
              type="file"
              onChange={handleFileChange}
              className="w-full"
            />

            {formData.fileName && (
              <p className="text-sm text-gray-600 mt-1">
                Current / Selected: {formData.fileName}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={btnLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition disabled:opacity-50"
          >
            {btnLoading ? "Updating..." : "Update Announcement"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default AdminEditAnnouncement;
