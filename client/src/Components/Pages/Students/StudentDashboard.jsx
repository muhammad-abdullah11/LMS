import StudentAllCourses from "./StudentAllCourses";
import AllUsers from "../Common/AllUsers";

const StudentDashboard = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full">
      <div className="w-full lg:w-[70%] px-4 sm:px-5 md:px-7 py-4 sm:py-5">
        <StudentAllCourses />
      </div>
      
      <div className="w-full lg:w-[30%] px-4 sm:px-5 md:px-3 py-4 sm:py-5 border-t lg:border-t-0 lg:border-l border-zinc-300">
        <AllUsers />
      </div>
    </div>
  );
};

export default StudentDashboard;