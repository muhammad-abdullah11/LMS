import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa6";
import { HiOutlineSpeakerphone } from "react-icons/hi";
import { MdOutlineAssignment } from "react-icons/md";
import { FaBook } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function StudentCourse() {
  const token = localStorage.getItem("token");
  const [course, setCourse] = useState(null);
  const [Assignments, setAssignments] = useState(null);
  const [attachment, setAttachment] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();

  const courseDetails = {
    name: course?.name,
    title: course?.title,
    code: course?.courseCode,
    description: course?.description,
  };

  const fetchCourse = async () => {
    try {
      const res = await axios.get(`/api/v1/courses/get-course/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCourse(res.data.course);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchAttachment = async () => {
    try {
      const res = await axios.get(
        `/api/v1/attachment/get-all-attachments/${id}/true`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAttachment(res.data.attachments);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchAssignments = async () => {
    try {
      const res = await axios.get(
        `/api/v1/assignments/get-all-assignments-by-course/${id}/true`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAssignments(res.data.Assignment);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCourse();
    fetchAssignments();
    fetchAttachment();
  }, [id]);

  return (
    <div className="p-3 sm:p-4 md:p-5">
      <section className="p-3 sm:p-4 md:p-5 border border-zinc-300 mt-4">
        {/* Top Links */}
        <div className="p-4 sm:p-6 md:p-7 border border-zinc-300">
          <div
            onClick={() => navigate(`/announcement`)}
            className="flex items-center gap-2 text-lg sm:text-xl md:text-2xl cursor-pointer"
          >
            <span className="shrink-0">
              <FaUsers />
            </span>
            <h3 className="text-[#2b4e84] font-bold hover:underline transition-all duration-150">
              Announcements
            </h3>
          </div>

          <div
            onClick={() =>
              navigate(`/attendance/${id}`, { state: courseDetails })
            }
            className="flex items-center gap-2 text-lg sm:text-xl md:text-2xl mt-3 cursor-pointer"
          >
            <span className="shrink-0">
              <HiOutlineSpeakerphone />
            </span>
            <h3 className="text-[#2b4e84] font-bold hover:underline transition-all duration-150">
              Attendance
            </h3>
          </div>
        </div>

        {/* Assignments */}
        <div className="border-b border-zinc-300 my-4 py-2">
          <h2 className="text-[#2b4e84] font-bold text-xl sm:text-2xl">
            Assignments
          </h2>

          {Assignments?.map((item, i) => (
            <div
              key={i}
              className="px-3 sm:px-6 py-2 flex items-start sm:items-center gap-2 text-base sm:text-lg"
            >
              <span className="mt-1 sm:mt-0 shrink-0">
                <MdOutlineAssignment />
              </span>
              <h3
                onClick={() => navigate(`/assignment/${item._id}`)}
                className="hover:underline transition-all duration-150 cursor-pointer break-words"
              >
                {item?.title}
              </h3>
            </div>
          ))}
        </div>

        <div className="border-b border-zinc-300 my-4 py-2">
          <h2 className="text-[#2b4e84] font-bold text-xl sm:text-2xl">
            Attachment
          </h2>

          {attachment?.map((att, i) => (
            <div
              key={i}
              className="px-3 sm:px-6 py-2 flex items-start sm:items-center gap-2 text-base sm:text-lg"
            >
              <span className="mt-1 sm:mt-0 shrink-0">
                <MdOutlineAssignment />
              </span>
              <h3
                onClick={() => navigate(`/attachment/${att._id}`)}
                className="hover:underline transition-all duration-150 cursor-pointer break-words"
              >
                {att?.title || att?.fileName}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default StudentCourse;
