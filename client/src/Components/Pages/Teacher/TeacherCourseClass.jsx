import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function TeacherCourseClass() {

    const [classes, setClass] = useState(null);
    const { Id } = useParams();
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

  const fetchClass = async () => {
    try {
      const res = await axios.get(`/api/v1/classes/get-class-by-id/${Id}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      setClass(res.data.class);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchClass();
  });

  return (
   <div className="px-7 py-5">
      <h1 className="font-bold text-2xl">{classes?.className}</h1>
      <h2 className="text-gray-700">{classes?.course?.name}</h2>
      <h3 className="text-lg font-medium mt-1">Attendance</h3>

      <div className="border px-2 py-4 mt-4 overflow-x-auto rounded-sm">
        <table className="w-full border border-gray-300 table-auto text-left">
          <thead className="bg-[#3e65a0] text-white text-lg">
            <tr>
              <th className="py-3 px-4 border-b">Sr No</th>
              <th className="py-3 px-4 border-b">Student Name</th>
              <th className="py-3 px-4 border-b">Student Email</th>
              <th className="py-3 px-4 border-b">Attendance</th>
              <th className="py-3 px-4 border-b">Edit</th>
            </tr>
          </thead>

          <tbody className="text-gray-700">
            {classes?.allStudents?.map((student, i) => {
              const presentList = classes?.attendance?.[0]?.PresentStudent || [];
              const absentList = classes?.attendance?.[0]?.AbsentStudent || [];

              const isPresent = presentList.some((s) => s._id === student._id);
              const isAbsent = absentList.some((s) => s._id === student._id);

              let status = "Not Marked";
              if (isPresent) status = "Present";
              if (isAbsent) status = "Absent";

              return (
                <tr
                  key={student._id || i}
                  className="even:bg-gray-100 hover:bg-gray-200 transition-all"
                >
                  <td className="py-2 px-4 border-b">{i + 1}</td>
                  <td className="py-2 px-4 border-b">{student.fullName}</td>
                  <td className="py-2 px-4 border-b">{student.email}</td>
                  <td className="py-2 px-4 border-b">{status}</td>
                  <td className="py-2 px-4 border-b">
                    <button
                      onClick={() =>
                        navigate(`/edit-attendance/${classes._id}`)
                      }
                      className="bg-[#2b4e84] p-1 text-white font-bold rounded-lg hover:bg-[#1f3b63] transition"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TeacherCourseClass;
