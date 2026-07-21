import React, { useState, useEffect } from "react";
import axios from "axios";
import {useParams } from "react-router-dom";
import StudentCourseIntroduction from "./StudentCourseIntroduction";

function StudentUserAttendance() {
  const [attendance, setAttendance] = useState([]);
  const [totalPresent, setTotalPresent] = useState(null);

  const { courseId } = useParams();
  const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

const course = {
  name: attendance[0]?.course?.name,
  title: attendance[0]?.course?.title,
  courseCode: attendance[0]?.course?.courseCode,
  description: attendance[0]?.course?.description,
};


  const fetchUserAttendance = async () => {
    try {
      const res = await axios.get(
        `/api/v1/classes/get-user-attendance/${userId}/${courseId}`
      ,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

      setAttendance(res.data.attendance || []);
    } catch (error) {
      console.error("Error fetching attendance:", error);
      alert(error.message);
    }
  };

  const totalPresentClasses = () => {
    let count = 0;

    attendance.forEach((att) => {
      if (att?.attendance?.PresentStudent?.includes(userId)) {
        count++;
      }
    });

    setTotalPresent(count);
  };

  useEffect(() => {
    fetchUserAttendance();
    totalPresentClasses();
  }, [userId, courseId]);

  return (
    <div className="p-6">

      <StudentCourseIntroduction course={course}/>
      

<div className="sm:hidden space-y-3">
  {attendance.length > 0 ? (
    attendance.map((att, index) => {
      const isPresent =
        att?.attendance[0]?.PresentStudent?.includes(userId);

      return (
        <div
          key={index}
          className="border border-gray-300 rounded-lg bg-white p-4 shadow-sm"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-500">
              {att.createdAt.slice(0, 10)}
            </span>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                isPresent
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {isPresent ? "Present" : "Absent"}
            </span>
          </div>

          <p className="font-semibold text-[#3e65a0]">
            {att.className}
          </p>

          <div className="flex justify-between text-sm mt-2">
            <span className="text-gray-500">Points</span>
            <span className="font-medium">
              {isPresent ? "1 / 1" : "0 / 1"}
            </span>
          </div>
        </div>
      );
    })
  ) : (
    <p className="text-center text-gray-500 py-4">
      No attendance available
    </p>
  )}

  {totalPresent !== null && (
    <div className="border border-gray-300 rounded-lg bg-gray-50 p-4 text-center font-semibold">
      Total: {totalPresent}/{attendance.length}
    </div>
  )}
</div>

<div className="hidden sm:block overflow-x-auto">
  <table className="w-full border border-gray-300 text-left">
    <thead className="bg-[#3e65a0] text-white">
      <tr>
        <th className="px-4 py-3 border border-gray-300">Date</th>
        <th className="px-4 py-3 border border-gray-300">Class Name</th>
        <th className="px-4 py-3 border border-gray-300">Status</th>
        <th className="px-4 py-3 border border-gray-300">Points</th>
      </tr>
    </thead>

    <tbody>
      {attendance.length > 0 ? (
        attendance.map((att, index) => (
          <tr key={index}>
            <td className="px-4 py-3 border border-gray-300">
              {att.createdAt.slice(0, 10)}
            </td>
            <td className="px-4 py-3 border border-gray-300">
              {att.className}
            </td>
            <td className="px-4 py-3 border border-gray-300">
              {att?.attendance[0]?.PresentStudent?.includes(userId)
                ? "Present"
                : "Absent"}
            </td>
            <td className="px-4 py-3 border border-gray-300">
              {att?.attendance[0]?.PresentStudent?.includes(userId)
                ? "1/1"
                : "0/1"}
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td
            className="px-4 py-3 border border-gray-300"
            colSpan="4"
          >
            No attendance available
          </td>
        </tr>
      )}
    </tbody>

    {totalPresent !== null && (
      <tfoot>
        <tr>
          <td
            colSpan="4"
            className="px-4 py-3 border border-gray-300 font-semibold"
          >
            {totalPresent}/{attendance.length}
          </td>
        </tr>
      </tfoot>
    )}
  </table>
</div>

    </div>
  );
}

export default StudentUserAttendance;
