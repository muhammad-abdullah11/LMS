import React from 'react'

function CourseIntroduction(props) {
    const course = props.course;
    console.warn(props)
    return (
        <div className="p-5 border border-zinc-300 my-2">
            <h2 className="text-[#2b4e84] font-bold text-3xl">
                {course?.name}{" "}({course?.title}) {course?.courseCode}
            </h2>
            <div>
                <h3 className="font-bold text-xl">Description</h3>
                <p>{course?.description}</p>
            </div>
        </div>


    )
}

export default CourseIntroduction
