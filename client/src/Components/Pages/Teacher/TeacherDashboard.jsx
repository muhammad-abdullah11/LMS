import TeacherAllCourses from "./TeacherAllCourses";
import { AllUsers } from "../index";

const TeacherDashboard = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full">
      <div className="w-full lg:w-[70%] py-5 px-4 lg:py-7 lg:px-5">
        <TeacherAllCourses />
      </div>

      <div className="w-full lg:w-[30%] py-5 px-4 lg:py-7 lg:px-5 mt-4 lg:mt-0">
        <AllUsers />
      </div>
    </div>
  );
};

export default TeacherDashboard;
