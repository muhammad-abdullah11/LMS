import { useState ,useEffect} from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Switch } from "antd";
import { toast} from 'react-hot-toast'


function TeacherAttachment() {

    const { id } = useParams();
    const [attachment, setAttachment] = useState(null);
    const [openDeleteDialog,setOpenDeleteDialog] = useState(false);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const fetchAttachment = async () => {
    try {
      const res = await axios.get(`/api/v1/attachment/get-attachment-by-id/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
        setAttachment(res.data.attachment);
    } catch (error) {
        toast.success("error")
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAttachment();
  }, [id]);

  const getSubmission = (studentEmail) => {
    return attachment?.submissions?.find(
      (sub) => sub.student.email === studentEmail
    );
  };

  const togglePrivacy = async (id, item) => {
  try {
    const res = await axios.patch(`/api/v1/attachment/toggle-privacy/${id}/${item}`,{},{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
    toast.success(res.data.message);
    fetchAttachment();
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong");
  }
};

const handleDelete = async () => {
  try {
    const res = await axios.delete(`/api/v1/attachment/delete-attachment/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
    toast.success(res.data.message);
    setOpenDeleteDialog(false); 
    navigate(-1); 
  } catch (error) {
    console.error("Delete failed:", error);
    toast.error("Failed to delete assignment.");
  }
};

  return (
   <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-4">

  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
    <button
      onClick={() => navigate(`/submission/${attachment?._id}`, { state: { name: "addFile" } })}
      className="py-2 px-4 bg-indigo-500 text-white rounded-lg"
    >
      Add new file Attachment
    </button>
    <button
      onClick={() => navigate(`/edit-attachment/${attachment?._id}`)}
      className="py-2 px-4 bg-yellow-500 text-white rounded-lg"
    >
      Edit Assignment
    </button>
  </div>

  <section className="rounded-sm px-4 py-4 bg-gray-100 border border-zinc-300 flex flex-col sm:flex-row sm:justify-between gap-4">
    <div className="flex items-center justify-between sm:flex-col gap-2 sm:gap-0">
      <h2 className="font-semibold">{attachment?.isPublic ? "Make Private" : "Make Public"}</h2>
      <button onClick={() => togglePrivacy(attachment._id, "isPublic")}>
        <Switch checked={attachment?.isPublic} />
      </button>
    </div>

    <div className="flex items-center justify-between sm:flex-col gap-2 sm:gap-0">
      <h2 className="font-semibold">{attachment?.allowSubmissionsAfterDueDate ? "NOT Allow" : "Allow"}</h2>
      <button onClick={() => togglePrivacy(attachment._id, "allowSubmissionsAfterDueDate")}>
        <Switch checked={attachment?.allowSubmissionsAfterDueDate} />
      </button>
    </div>

    <div className="flex items-center justify-between sm:flex-col gap-2 sm:gap-0">
      <h2 className="font-semibold">{attachment?.typeSubmission ? "Close Submissions" : "Open Submissions"}</h2>
      <button onClick={() => togglePrivacy(attachment._id, "typeSubmission")}>
        <Switch checked={attachment?.typeSubmission} />
      </button>
    </div>
  </section>

  <div className="space-y-2">
    <h1 className="text-2xl sm:text-3xl font-bold">{attachment?.title}</h1>
    {attachment?.description && (
      <p className="text-justify py-2 border-b">
        <span className="font-bold">Description:</span> {attachment?.description}
      </p>
    )}
  </div>

  <section className="bg-gray-100 px-4 py-4 rounded-sm border border-zinc-300 space-y-2">
    <h2 className="font-bold text-lg font-mono">Assignment Info</h2>
    <div className="space-y-1">
      <p className="font-mono"><span className="font-bold">Assignment Status:</span> <span className="font-normal">{attachment?.isPublic ? "True" : "False"}</span></p>
      <p className="font-mono"><span className="font-bold">Allow Submission After Due Date:</span> <span className="font-normal">{attachment?.allowSubmissionsAfterDueDate ? "True" : "False"}</span></p>
      <p className="font-mono"><span className="font-bold">Assignment Type Submissions:</span> <span className="font-normal">{attachment?.typeSubmission ? "True" : "False"}</span></p>
    </div>
  </section>

  {attachment?.files.length > 0 && (
    <div className="space-y-2">
      <h2 className="font-semibold text-2xl mb-2">Attachment File</h2>
      {attachment.files.map((file, i) => (
        <div key={i} className="p-4 bg-gray-50 border border-gray-300 rounded">
          <a
            href={file?.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            {file?.fileName}
          </a>
        </div>
      ))}
    </div>
  )}

  {attachment?.typeSubmission && (
    <div className="hidden sm:block overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">Student Name</th>
            <th className="border px-4 py-2 text-left">Email</th>
            <th className="border px-4 py-2 text-left">Submitted File</th>
            <th className="border px-4 py-2 text-left">Submitted At</th>
          </tr>
        </thead>
        <tbody>
          {attachment?.course?.enrolledStudents?.map((student, i) => {
            const submission = getSubmission(student.email);
            return (
              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="border px-4 py-2">{student.fullName}</td>
                <td className="border px-4 py-2">{student.email}</td>
                <td className="border px-4 py-2">
                  {submission?.files ? (
                    <a
                      href={submission.files.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      {submission.files.filename}
                    </a>
                  ) : (
                    <span className="text-gray-500">Not Submitted</span>
                  )}
                </td>
                <td className="border px-4 py-2">
                  {submission ? new Date(submission.submittedAt).toLocaleString() : "-"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  )}

  {attachment?.typeSubmission && (
    <div className="sm:hidden space-y-3">
      {attachment?.course?.enrolledStudents?.map((student, i) => {
        const submission = getSubmission(student.email);
        return (
          <div key={i} className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm space-y-1">
            <p className="font-semibold">{student.fullName}</p>
            <p className="text-sm text-gray-600">{student.email}</p>
            <p className="text-sm">
              File: {submission?.files ? (
                <a href={submission.files.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                  {submission.files.filename}
                </a>
              ) : (
                <span className="text-gray-500">Not Submitted</span>
              )}
            </p>
            <p className="text-sm text-gray-600">
              Submitted At: {submission ? new Date(submission.submittedAt).toLocaleString() : "-"}
            </p>
          </div>
        );
      })}
    </div>
  )}

  <button
    onClick={() => setOpenDeleteDialog(true)}
    className="py-2 px-4 bg-red-600 text-white rounded-lg my-2"
  >
    Delete
  </button>

  {openDeleteDialog && (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100 bg-opacity-50 z-50">
      <div className="bg-white w-full max-w-sm mx-4 p-6 rounded-xl shadow-xl animate-fadeIn">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Are you sure?</h2>
        <p className="text-gray-600 mb-6">Do you really want to delete this item? This action cannot be undone.</p>
        <div className="flex justify-end gap-3">
          <button onClick={() => setOpenDeleteDialog(false)} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition">Cancel</button>
          <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">Delete</button>
        </div>
      </div>
    </div>
  )}

</div>


)
}

export default TeacherAttachment