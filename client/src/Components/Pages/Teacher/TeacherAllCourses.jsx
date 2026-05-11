import React, { useEffect, useState } from 'react'
import { CiFilter } from "react-icons/ci";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


function TeacherAllCourses() {

  const [courses,setCourses] = useState();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId")
  const token = localStorage.getItem("token");

const fetchuserCourses = async () => {
  try {

    if (!token) {
      return;
    }

    const res = await axios.get(
      `/api/v1/courses/get-instructor-courses/${userId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setCourses(res.data.courses);
  } catch (error) {
    console.error("API ERROR:", error);
  }
};

  useEffect(()=>{
    fetchuserCourses()
  },[])
  

  return (
   <div className="flex flex-col space-y-3 border rounded-md">
  <div className="bg-[#e8f0fd] h-10 flex items-center px-4 font-bold rounded-md">
    <h3 className="text-lg">Course overview</h3>
  </div>

  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-3 sm:px-5 gap-2">
    <div className="flex text-zinc-700 items-center text-md rounded-md hover:bg-[#3e65a0] hover:text-white duration-200 transition-all p-3 border">
      <span><CiFilter/></span>
      <select defaultValue="IN PROCESS" className="ml-2 px-3 py-2 sm:py-1 rounded-md">
        <option value="IN PROCESS">IN PROCESS</option>
        <option value="REMOVE">Remove all from view</option>
        <option value="PAST">PAST</option>
        <option value="FUTURE">FUTURE</option>
      </select>
    </div>

    <div className="flex text-zinc-700 items-center text-md hover:bg-[#3e65a0] rounded-md hover:text-white duration-200 transition-all p-3 border">
      <select defaultValue="IN PROCESS" className="px-3 py-1 sm:py-1 rounded-2xl">
        <option value="LIST">List</option>
        <option value="GRID">Grid</option>
      </select>
    </div>
  </div>

  <section className="border p-3 sm:p-5 mx-2 sm:mx-5 mb-5 rounded-md space-y-2">
    {courses?.map((course, i) => (
      <div
        key={i}
        className="border-b px-3 sm:px-4 py-2 cursor-pointer hover:bg-gray-50 transition-all duration-150"
        onClick={() => navigate(`/course/${course._id}`)}
      >
        <h4 className="font-semibold text-sm sm:text-base">{course.semester} semester</h4>
        <p className="text-sm sm:text-base hover:underline transition-all duration-200">
          {course?.name}-{course?.title}-{course?.courseCode}-{course?.lab && "Lab-"}
          {course?.department?.name}-{course?.Shift || "Morning"}
        </p>
      </div>
    ))}
  </section>
</div>

 
)
}

export default TeacherAllCourses
