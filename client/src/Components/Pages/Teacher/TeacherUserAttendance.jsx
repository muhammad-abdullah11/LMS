import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";


const TeacherUserAttendance = () => {

  const [classes, setClasses] = useState(null);
  const { courseId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchAllClasses = async () => {
    try {
      const res = await axios.get(`/api/v1/classes/get-all-classes/${courseId}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      setClasses(res.data.classes);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAllClasses();
  }, [courseId]);

  return (
   <div className="px-4 sm:px-7 py-5 relative">

  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
    <h1 className="font-bold text-xl sm:text-2xl text-[#2b4e84]">User Attendance</h1>
    <button 
      onClick={() => navigate(`/add-session/${courseId}`)}
      className="border-2 rounded-lg font-bold text-sm sm:text-lg text-[#2b4e84] px-3 py-1 sm:px-4 sm:py-2"
    >
      Add session
    </button>
  </div>

  {classes?.length > 0 ? (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 table-auto text-left">
        <thead className="bg-[#3e65a0] text-white text-sm sm:text-lg">
          <tr>
            <th className="py-2 sm:py-3 px-2 sm:px-4 border-b">Sr No</th>
            <th className="py-2 sm:py-3 px-2 sm:px-4 border-b">Class Name</th>
            <th className="py-2 sm:py-3 px-2 sm:px-4 border-b">Date</th>
            <th className="py-2 sm:py-3 px-2 sm:px-4 border-b">View</th>
          </tr>
        </thead>

        <tbody className="text-gray-700 text-sm sm:text-base">
          {classes.map((classItem, i) => (
            <tr key={i} className="even:bg-gray-100 hover:bg-gray-200 transition-all">
              <td className="py-1 sm:py-2 px-2 sm:px-4 border-b">{i + 1}</td>
              <td className="py-1 sm:py-2 px-2 sm:px-4 border-b">{classItem.className}</td>
              <td className="py-1 sm:py-2 px-2 sm:px-4 border-b">{new Date(classItem.createdAt).toLocaleDateString()}</td>
              <td className="py-1 sm:py-2 px-2 sm:px-4 border-b">
                <button  
                  onClick={() => navigate(`/class/${classItem._id}`)}
                  className="bg-[#2b4e84] p-1 sm:p-2 text-white font-bold rounded-lg text-xs sm:text-sm"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <p className="text-gray-500 mt-4">No sessions available.</p>
  )}
</div>

  );
};

export default TeacherUserAttendance;
