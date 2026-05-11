import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import moment from "moment";
import { authContext } from "../../Contexts/AuthContext";

function StudentUserAssignments() {
  const token = localStorage.getItem("token");
  const [assignment, setAssignment] = useState(null);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [allowSubmission, setAllowSubmission] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(authContext);

  const fetchAssignment = async () => {
    try {
      const res = await axios.get(
        `/api/v1/assignments/get-assignment/${id}/${user._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAssignment(res.data.assignment);
      setSubmissionStatus(res.data.submissionStatus.submissions[0] || null);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAssignment();
  }, [assignment]);

  useEffect(() => {
    if (!assignment) return;

    const todayDate = new Date();
    const dueDate = new Date(assignment?.dueDate);

    if (assignment.allowSubmissionsAfterDueDate || todayDate <= dueDate) {
      setAllowSubmission(true);
    } else {
      setAllowSubmission(false);
    }
  }, [assignment]);

  if (!assignment) return <p className="text-center p-4">Loading...</p>;

  return (
    <>
      <div className="border border-zinc-300 px-4 sm:px-6 py-4 sm:py-5 mx-3 sm:mx-6 my-4 sm:my-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-[#2b4e84] break-words">
          {assignment.title}
        </h2>

        <h2 className="text-lg sm:text-xl font-semibold">
          Marks: {assignment.maxMarks}
        </h2>

        {assignment.attachments && (
          <div className="break-words">
            <a
              href={assignment.attachments.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#2b4e84]"
            >
              {assignment.attachments.filename}
            </a>
          </div>
        )}

        <p className="text-justify py-2 border-b text-sm sm:text-base">
          <span className="font-bold">Description: </span>
          {assignment.description}
        </p>


        {assignment?.typeSubmission && (
          <>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#2b4e84] my-2">
              Submission Status
            </h3>

<div className="sm:hidden mt-4 space-y-4">
  <div className="border border-zinc-300 rounded-lg bg-white shadow-sm">
    
    <div className="flex justify-between items-center px-4 py-3 border-b">
      <h4 className="font-semibold text-[#2b4e84]">
        Submission Status
      </h4>

      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${
          submissionStatus
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {submissionStatus ? "Submitted" : "Not Submitted"}
      </span>
    </div>

    <div className="px-4 py-3 space-y-3 text-sm">
      <div className="flex justify-between">
        <span className="text-zinc-500">Grading</span>
        <span className="font-medium">
          {submissionStatus?.graded ? "Graded" : "Not graded"}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="text-zinc-500">Due Date</span>
        <span className="font-medium">
          {assignment.dueDate?.slice(0, 10)}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="text-zinc-500">Time Remaining</span>
        <span className="font-medium">
          {moment(assignment.dueDate).fromNow()}
        </span>
      </div>

      {submissionStatus && (
        <div>
          <span className="text-zinc-500 block mb-1">
            Submitted File
          </span>
          <a
            href={submissionStatus?.files?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2b4e84] underline break-words font-medium"
          >
            {submissionStatus?.files?.filename}
          </a>
        </div>
      )}

      <div>
        <span className="text-zinc-500 block mb-1">
          Instructor Comments
        </span>
        <p className="font-medium break-words">
          {submissionStatus?.remarks || "No comments"}
        </p>
      </div>
    </div>
  </div>
</div>

            <div className="overflow-x-auto hidden sm:block">
              <table className="flex min-w-[600px] w-full">
                <thead className="w-[40%] sm:w-[30%]">
                  <tr className="flex flex-col px-2 sm:px-4 py-4 sm:py-6 space-y-1">
                    <th className="px-3 py-4 border border-zinc-300">
                      Submission status
                    </th>
                    <th className="px-3 py-4 border border-zinc-300">
                      Grading status
                    </th>
                    <th className="px-3 py-4 border border-zinc-300">
                      Due Date
                    </th>
                    <th className="px-3 py-4 border border-zinc-300">
                      Time remaining
                    </th>
                    {submissionStatus && (
                      <th className="px-3 py-4 border border-zinc-300">
                        File submissions
                      </th>
                    )}
                    <th className="px-3 py-4 border border-zinc-300">
                      Submission comments
                    </th>
                  </tr>
                </thead>

                <tbody className="w-[60%] sm:w-[70%]">
                  <tr className="flex flex-col px-2 sm:px-4 py-4 sm:py-6 space-y-1">
                    <td
                      className={`px-3 py-4 border border-zinc-300 ${
                        submissionStatus ? "bg-[#cfefcf]" : ""
                      }`}
                    >
                      {submissionStatus ? "True" : "False"}
                    </td>

                    <td
                      className={`px-3 py-4 border border-zinc-300 ${
                        submissionStatus?.graded ? "bg-[#cfefcf]" : ""
                      }`}
                    >
                      {submissionStatus?.graded ? "Graded" : "Not graded"}
                    </td>

                    <td className="px-3 py-4 border border-zinc-300">
                      {assignment.dueDate?.slice(0, 10)}
                    </td>

                    <td className="px-3 py-4 border border-zinc-300">
                      {moment(assignment.dueDate).fromNow()}
                    </td>

                    {submissionStatus && (
                      <td className="px-3 py-4 border border-zinc-300 underline break-words">
                        <a
                          href={submissionStatus?.files?.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {submissionStatus?.files?.filename}
                        </a>
                      </td>
                    )}

                    <td className="px-3 py-4 border border-zinc-300 break-words">
                      {submissionStatus?.remarks || "No Comments"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center gap-2 mx-auto w-fit mt-4 text-center">
              {submissionStatus ? (
                <button className="p-3 uppercase bg-[#e6e6e6] text-sm font-bold">
                  Submitted
                </button>
              ) : allowSubmission ? (
                <>
                  <button
                    onClick={() =>
                      navigate(`/submission/${id}`, {
                        state: { name: "assignment" },
                      })
                    }
                    className="p-3 uppercase bg-[#e6e6e6] text-sm font-bold"
                  >
                    Add Submission
                  </button>
                  <p className="text-sm">You have not made a submission yet.</p>
                </>
              ) : (
                <>
                  <button className="p-3 uppercase bg-[#e6e6e6] text-sm font-bold">
                    Submission Time is Over
                  </button>
                  <p className="text-sm">You have not made a submission yet.</p>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default StudentUserAssignments;
