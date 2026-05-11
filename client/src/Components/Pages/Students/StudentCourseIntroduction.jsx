import React from "react";

function StudentCourseIntroduction(props) {
  const course = props.course;

  return (
    <div>
      {course?.name ? (
        <div className="p-3 sm:p-4 md:p-5 border border-zinc-300 my-2">
          <h2 className="text-[#2b4e84] font-bold text-xl sm:text-2xl md:text-3xl break-words">
            {course?.name}{" "}
            <span className="whitespace-normal">
              ({course?.title}) {course?.courseCode}
            </span>
          </h2>

          <div className="mt-2 sm:mt-3">
            <h3 className="font-bold text-lg sm:text-xl">Description</h3>
            <p className="text-sm sm:text-base md:text-lg break-words">
              {course?.description}
            </p>
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default StudentCourseIntroduction;
