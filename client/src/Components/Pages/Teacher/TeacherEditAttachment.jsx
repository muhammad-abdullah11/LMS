import { useState ,useEffect} from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast} from 'react-hot-toast'


const TeacherEditAttachment = () => {
  const { id } = useParams();
  const userId = localStorage.getItem("userId");
  const [attachment,setAttachment] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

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
      data.append("attac", formData.file);
      data.append("fileName", formData.file.name);
    }

    try {
    const res =  await axios.put(`/api/v1/attachment/update-attachment/${id}`, data,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
        toast.success(res.data.message)
      navigate(-1);

    } catch (err) {
      console.error("Error:", err);
      toast.success("Failed to create assignment.");
    } finally {
      setLoading(false);
    }
  };

  const fetchAttachment = async () => {
    try {
      const res = await axios.get(`/api/v1/attachment/get-attachment-by-id/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      const a = res.data.attachment;
      setAttachment(a);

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
      fetchAttachment();
    }, []);
  

  return (
   <div className="flex justify-center items-start min-h-screen bg-gray-50 py-10 px-4">
  <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-8 space-y-6">
    <h1 className="text-3xl font-bold text-gray-800 text-center">
      Edit Attachment
    </h1>

    <form
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className="space-y-5"
    >
      <div>
        <label className="font-medium text-gray-700">Title</label>
        <input
          type="text"
          name="title"
          required
          value={formData.title}
          onChange={handleChange}
          className="mt-1 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter attachment title"
        />
      </div>

      <div>
        <label className="font-medium text-gray-700">Description</label>
        <textarea
          name="description"
          rows={4}
          value={formData.description}
          onChange={handleChange}
          className="mt-1 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter description (optional)"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="font-medium text-gray-700">Max Marks</label>
          <input
            type="number"
            name="maxMarks"
            value={formData.maxMarks}
            onChange={handleChange}
            className="mt-1 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter max marks"
          />
        </div>
        <div className="flex-1">
          <label className="font-medium text-gray-700">Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="mt-1 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:gap-4">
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
          Allow submissions after due date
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

      <div>
        <label className="font-medium text-gray-700">Attachment</label>
        <input
          type="file"
          name="attac"
          onChange={handleFileChange}
          className="mt-1"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-lg text-white bg-indigo-500 hover:bg-indigo-600 transition-colors font-semibold"
      >
        {loading ? "Uploading..." : "Save Changes"}
      </button>
    </form>
  </div>
</div>

  );
};

export default TeacherEditAttachment;
