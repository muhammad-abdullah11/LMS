import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa6";
import { HiOutlineSpeakerphone } from "react-icons/hi";
import { MdOutlineAssignment } from "react-icons/md";
import { FaBook } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";


function TeacherCourse() {

    const [course,setCourse] = useState(null);
  const [Assignments,setAssignments] = useState(null);
  const [attachments,setAttachments] = useState(null);
  const token = localStorage.getItem("token");

  const navigate = useNavigate();
  const {id} = useParams()

  const courseDetails = {
            name: course?.name ,
            title:course?.title ,
            code:course?.courseCode ,
            description: course?.description
  }
  
  const fetchCourse = async () => {
    try {
      const res = await axios.get(`/api/v1/courses/get-course/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      setCourse(res.data.course);
    } catch (error) {
      console.error(error)
    }
  }
  const fetchAttachment = async () => {
    try {
      const res = await axios.get(`/api/v1/attachment/get-all-attachments/${id}/false`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      setAttachments(res.data.attachments);
    } catch (error) {
      console.error(error)
    }
  }
  
  const fetchAssignments = async () => {
    try {
      const res = await axios.get(`/api/v1/assignments/get-all-assignments-by-course/${id}/false`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
        setAssignments(res.data.Assignment);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(()=>{
    fetchCourse();
    fetchAssignments();
    fetchAttachment();
  },[id]);
  
  
  
  return (
   <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6">

  <div className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-6 shadow-sm">
    <h1 className="text-2xl sm:text-3xl font-bold text-[#2b4e84]">
      {course?.title}
    </h1>
    {course?.description && (
      <p className="text-gray-600 mt-2">{course?.description}</p>
    )}
    <p className="text-sm text-gray-500 mt-1">
      Course Code: {course?.courseCode}
    </p>
  </div>

  <div
    onClick={() => navigate(`/attendance/${id}`, { state: courseDetails })}
    className="flex items-center gap-3 bg-[#2b4e84] text-white p-3 sm:p-4 rounded-xl cursor-pointer hover:bg-[#243f6b] transition"
  >
    <HiOutlineSpeakerphone className="text-2xl sm:text-3xl" />
    <span className="text-base sm:text-lg font-semibold">Attendance</span>
  </div>

  <section className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-6 shadow-sm">
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
      <h2 className="text-xl sm:text-2xl font-bold text-[#2b4e84]">Assignments</h2>
      <button
        onClick={() => navigate(`/create-assignment/${id}`)}
        className="bg-[#2b4e84] text-white px-4 py-2 rounded-lg hover:bg-[#243f6b] transition w-full sm:w-auto"
      >
        + Create Assignment
      </button>
    </div>

    {Assignments?.length === 0 ? (
      <p className="text-gray-500">No assignments created yet.</p>
    ) : (
      <div className="space-y-3">
        {Assignments?.map((item) => (
          <div
            key={item._id}
            onClick={() => navigate(`/view-assignment/${item._id}`)}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition gap-2 sm:gap-0"
          >
            <div className="flex items-center gap-3">
              <MdOutlineAssignment className="text-xl text-gray-600" />
              <span className="font-medium">{item.title}</span>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold w-fit ${
                item.isPublic ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"
              }`}
            >
              {item.isPublic ? "Public" : "Private"}
            </span>
          </div>
        ))}
      </div>
    )}
  </section>

  <section className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-6 shadow-sm">
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
      <h2 className="text-xl sm:text-2xl font-bold text-[#2b4e84]">Attachments</h2>
      <button
        onClick={() => navigate(`/create-attachment/${id}`)}
        className="bg-[#2b4e84] text-white px-4 py-2 rounded-lg hover:bg-[#243f6b] transition w-full sm:w-auto"
      >
        + Create Attachment
      </button>
    </div>

    {attachments?.length === 0 ? (
      <p className="text-gray-500">No attachments uploaded yet.</p>
    ) : (
      <div className="space-y-3">
        {attachments?.map((att) => (
          <div
            key={att._id}
            onClick={() => navigate(`/attachment/${att._id}`)}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition gap-2 sm:gap-0"
          >
            <div className="flex items-center gap-3">
              <FaBook className="text-xl text-gray-600" />
              <span className="font-medium">{att.title || att.fileName}</span>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold w-fit ${
                att.isPublic ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"
              }`}
            >
              {att.isPublic ? "Public" : "Private"}
            </span>
          </div>
        ))}
      </div>
    )}
  </section>
</div>

  );

}

export default TeacherCourse
