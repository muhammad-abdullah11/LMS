import React, { useEffect, useState } from 'react';
import { CiFilter } from "react-icons/ci";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function StudentAllCourses() {
  const [courses, setCourses] = useState();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const fetchuserCourses = async () => {
    try {
      const res = await axios.get(`/api/v1/courses/get-user-courses/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setCourses(res.data.courses);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchuserCourses();
    }
  }, [userId]);

  return (
    <div className='flex flex-col space-y-3 border rounded-md'>
      {/* Header */}
      <div className='bg-[#e8f0fd] h-10 flex items-center px-3 sm:px-4 font-bold rounded-t-md'>
        <h3 className='text-base sm:text-lg'>Course overview</h3>
      </div>

      {/* Filters Section */}
      <div className='flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0 px-3 sm:px-5'>
        {/* Filter Dropdown */}
        <div className='flex text-zinc-700 items-center text-sm sm:text-md rounded-md hover:bg-[#3e65a0] hover:text-white duration-200 transition-all p-2 sm:p-3 border'>
          <span className='mr-1 sm:mr-2'><CiFilter size={20} /></span>
          <select 
            defaultValue="IN PROCESS" 
            className='bg-transparent outline-none cursor-pointer flex-1 sm:flex-none px-2 sm:px-3 py-1 sm:py-2 text-sm sm:text-base'
          >
            <option value="IN PROCESS" className='bg-white text-black'>IN PROCESS</option>
            <option value="REMOVE" className='bg-white text-black'>Remove all from view</option>
            <option value="PAST" className='bg-white text-black'>PAST</option>
            <option value="FUTURE" className='bg-white text-black'>FUTURE</option>
          </select>
        </div>

        <div className='flex text-zinc-700 items-center text-sm sm:text-md hover:bg-[#3e65a0] rounded-md hover:text-white duration-200 transition-all p-2 sm:p-3 border'>
          <select 
            defaultValue="List" 
            className='bg-transparent outline-none cursor-pointer flex-1 sm:flex-none px-2 sm:px-3 py-1 text-sm sm:text-base'
          >
            <option value="List" className='bg-white text-black'>List</option>
            <option value="Grid" className='bg-white text-black'>Grid</option>
          </select>
        </div>
      </div>

      <section className='border p-3 sm:p-5 mx-3 sm:mx-5 mb-3 sm:mb-5 rounded-md'>
        {courses && courses.length > 0 ? (
          courses.map((course, i) => (
            <div 
              key={i} 
              className='border-b last:border-b-0 px-2 sm:px-4 py-3 sm:py-2 cursor-pointer hover:bg-gray-50 transition-colors'
              onClick={() => navigate(`/course/${course._id}`)}
            >
              <h4 className='font-semibold text-sm sm:text-base mb-1'>
                {course?.semester} semester
              </h4>
              <p className='hover:underline transition-all duration-200 text-xs sm:text-sm md:text-base text-gray-700 break-words'>
                {course?.name}-{course?.title}-{course?.courseCode}
                {course?.lab && "-Lab"}
                {course?.department?.name && `-${course.department.name}`}
                -{course?.Shift || "Morning"}
              </p>
            </div>
          ))
        ) : (
          <div className='text-center py-8 text-gray-500'>
            <p className='text-sm sm:text-base'>No courses found</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default StudentAllCourses;