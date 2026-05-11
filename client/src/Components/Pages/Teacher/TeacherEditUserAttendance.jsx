import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from 'react-hot-toast'

function TeacherEditUserAttendance() {
  const [classes, setClass] = useState(null);
  const { Id } = useParams();
  const token = localStorage.getItem("token");

  const [PresentStudent, setPresentStudent] = useState([]);
  const [AbsentStudent, setAbsentStudent] = useState([]);

  const Attendance = (id, func) => {
    if (func === "p") {
      if (!PresentStudent.includes(id)) {
        setPresentStudent((prev) => [...prev, id]);
      }
      if (AbsentStudent.includes(id)) {
        setAbsentStudent((prev) => prev.filter((s_id) => s_id !== id));
      }
    }

    if (func === "a") {
      if (!AbsentStudent.includes(id)) {
        setAbsentStudent((prev) => [...prev, id]);
      }
      if (PresentStudent.includes(id)) {
        setPresentStudent((prev) => prev.filter((s_id) => s_id !== id));
      }
    }
  };

  const submitAttendance = async () => {
    const att = { PresentStudent, AbsentStudent };
    try {
      const res = await axios.put(
        `/api/v1/classes/add-attendance/${classes._id}`,
        att, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
      );
      toast.success(res.data.message);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchClass = async () => {
    try {
      const res = await axios.get(`/api/v1/classes/get-class-by-id/${Id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const classData = res.data.class;
      setClass(classData);

      if (classData?.attendance?.[0]) {
        setPresentStudent(classData.attendance[0].PresentStudent.map(s => s._id || s));
        setAbsentStudent(classData.attendance[0].AbsentStudent.map(s => s._id || s));
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchClass();
  }, [Id]);

  const markAllPresent = () => {
    const allIds = classes?.allStudents?.map(s => s._id) || [];
    setPresentStudent(allIds);
    setAbsentStudent([]);
  };

  const markAllAbsent = () => {
    const allIds = classes?.allStudents?.map(s => s._id) || [];
    setAbsentStudent(allIds);
    setPresentStudent([]);
  };

  return (
    <div className="px-4 sm:px-7 py-5">

      <h1 className="font-bold text-xl sm:text-2xl text-[#2b4e84]">{classes?.className}</h1>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-4 gap-4">
        <div>
          <h2 className="text-lg font-semibold">Mark Attendance</h2>
          <p className="text-gray-600">{classes?.course?.name}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={markAllPresent}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-bold text-sm transition-all shadow-md active:scale-95"
          >
            Present All
          </button>
          <button
            onClick={markAllAbsent}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold text-sm transition-all shadow-md active:scale-95"
          >
            Absent All
          </button>
        </div>
      </div>

      <div className="border px-2 py-4 mt-6 overflow-x-auto rounded-md shadow-sm">
        <table className="min-w-full table-auto text-left border border-gray-300">
          <thead className="bg-[#3e65a0] text-white text-sm sm:text-lg">
            <tr>
              <th className="py-2 sm:py-3 px-2 sm:px-4 border-b">Sr No</th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 border-b">Student Name</th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 border-b text-center">Attendance</th>
            </tr>
          </thead>

          <tbody className="text-gray-700 text-sm sm:text-base">
            {classes?.allStudents?.map((student, i) => {
              const isPresent = PresentStudent.includes(student._id);
              const isAbsent = AbsentStudent.includes(student._id);

              let statusText = <span className="text-gray-400">Not Marked</span>;
              if (isPresent) statusText = <span className="text-green-600 font-bold">Present</span>;
              if (isAbsent) statusText = <span className="text-red-600 font-bold">Absent</span>;

              return (
                <tr key={i} className="even:bg-gray-50 hover:bg-gray-100 transition-all">
                  <td className="py-2 sm:py-3 px-2 sm:px-4 border-b">{i + 1}</td>
                  <td className="py-2 sm:py-3 px-2 sm:px-4 border-b">
                    <div className="font-semibold">{student.fullName}</div>
                    <div className="text-xs text-gray-500">{student.email}</div>
                  </td>
                  <td className="py-2 sm:py-3 px-2 sm:px-4 border-b">
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                      <div className="flex gap-6 items-center">
                        <label className="flex items-center gap-2 cursor-pointer group">
                          <input
                            type="radio"
                            name={student._id}
                            className="accent-green-600 w-5 h-5 cursor-pointer"
                            checked={isPresent}
                            onChange={() => Attendance(student._id, "p")}
                          />
                          <span className="font-bold group-hover:text-green-600">P</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer group">
                          <input
                            type="radio"
                            name={student._id}
                            className="accent-red-600 w-5 h-5 cursor-pointer"
                            checked={isAbsent}
                            onChange={() => Attendance(student._id, "a")}
                          />
                          <span className="font-bold group-hover:text-red-600">A</span>
                        </label>
                      </div>
                      <div className="w-24 text-center text-xs sm:text-sm uppercase">
                        {statusText}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>

          <tfoot>
            <tr className="bg-gray-50">
              <td colSpan={3} className="py-4 px-4 text-center">
                <button
                  onClick={submitAttendance}
                  className="bg-[#2b4e84] hover:bg-[#1a3a6b] px-8 py-3 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95"
                >
                  Save Attendance
                </button>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

  );
}

export default TeacherEditUserAttendance;
