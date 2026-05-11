import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import moment from "moment";

function StudentAttachment() {
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");
  const { id } = useParams();
  const navigate = useNavigate();

  const [attachment, setAttachment] = useState(null);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [allowSubmission, setAllowSubmission] = useState(false);

  // Fetch attachment
  const fetchAttachment = async () => {
    try {
      const res = await axios.get(`/api/v1/attachment/get-attachment/${id}/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setAttachment(res.data.attachment);
      setSubmissionStatus(res.data.submissionStatus?.submissions[0] || null);
    } catch (error) {
      console.error(error);
    }
  };

  const allowSubmissionFunc = (attachmentData) => {
    if (!attachmentData) return;

    const today = new Date();
    const due = new Date(attachmentData?.dueDate);

    if (isNaN(due.getTime())) {
      setAllowSubmission(true);
      return;
    }

    if (attachmentData?.allowSubmissionsAfterDueDate) {
      setAllowSubmission(true);
      return;
    }

    setAllowSubmission(today <= due);
  };

  useEffect(() => {
    fetchAttachment();
  }, []);

  useEffect(() => {
    if (attachment) allowSubmissionFunc(attachment);
  }, [attachment]);

  return (
    <div className="border border-zinc-300 px-4 sm:px-5 md:px-6 py-4 sm:py-5 mx-3 sm:mx-4 md:mx-6 my-4 sm:my-5 md:my-6 rounded-lg">

      {/* Title */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#2b4e84] mb-4 sm:mb-5">
        {attachment?.title}
      </h2>

      <h2 className="font-semibold text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3">
        Attachment File
      </h2>
      {attachment?.files?.map((file, i) => (
        <div key={i} className="mb-3 sm:mb-4 p-3 sm:p-4 bg-gray-50 border border-gray-300 rounded">
          <a
            href={file.fileUrl}
            target="_blank"
            download
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline text-sm sm:text-base break-words"
          >
            {file.fileName}
          </a>
        </div>
      ))}

      {attachment?.description && (
        <p className="text-justify py-2 sm:py-3 border-b text-sm sm:text-base">
          <span className="font-bold">Description:</span> {attachment.description}
        </p>
      )}

      {!attachment?.typeSubmission && (
        <p className="mt-4 text-red-500 font-semibold text-sm sm:text-base">
          Submissions are disabled for this attachment.
        </p>
      )}

      {attachment?.typeSubmission && (
        <>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#2b4e84] my-4 sm:my-5">
            Submission Status
          </h3>

          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="px-3 py-4 border border-zinc-300 bg-gray-50 text-left font-semibold">Label</th>
                  <th className="px-3 py-4 border border-zinc-300 bg-gray-50 text-left font-semibold">Value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-3 py-4 border border-zinc-300 font-medium">Submission status</td>
                  <td className={`px-3 py-4 border border-zinc-300 ${submissionStatus ? "bg-[#cfefcf]" : ""}`}>
                    {submissionStatus ? "True" : "False"}
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-4 border border-zinc-300 font-medium">Grading status</td>
                  <td className={`px-3 py-4 border border-zinc-300 ${submissionStatus?.graded ? "bg-[#cfefcf]" : ""}`}>
                    Not graded
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-4 border border-zinc-300 font-medium">Due Date</td>
                  <td className="px-3 py-4 border border-zinc-300">{attachment?.dueDate}</td>
                </tr>
                <tr>
                  <td className="px-3 py-4 border border-zinc-300 font-medium">Time remaining</td>
                  <td className="px-3 py-4 border border-zinc-300">{moment(attachment?.dueDate).fromNow()}</td>
                </tr>
                {submissionStatus && (
                  <tr>
                    <td className="px-3 py-4 border border-zinc-300 font-medium">File submissions</td>
                    <td className="px-3 py-4 border border-zinc-300 underline">
                      <a href={submissionStatus?.files?.url} target="main" className="text-blue-500 hover:text-blue-700">
                        {submissionStatus?.files?.filename}
                      </a>
                    </td>
                  </tr>
                )}
                <tr>
                  <td className="px-3 py-4 border border-zinc-300 font-medium">Submission comments</td>
                  <td className="px-3 py-4 border border-zinc-300">{submissionStatus?.remarks || "No Comments"}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="lg:hidden space-y-3">
            <div className="border border-zinc-300 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-3 py-2 font-semibold text-sm">Submission status</div>
              <div className={`px-3 py-3 text-sm ${submissionStatus ? "bg-[#cfefcf]" : ""}`}>
                {submissionStatus ? "True" : "False"}
              </div>
            </div>

            <div className="border border-zinc-300 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-3 py-2 font-semibold text-sm">Grading status</div>
              <div className={`px-3 py-3 text-sm ${submissionStatus?.graded ? "bg-[#cfefcf]" : ""}`}>
                Not graded
              </div>
            </div>

            <div className="border border-zinc-300 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-3 py-2 font-semibold text-sm">Due Date</div>
              <div className="px-3 py-3 text-sm">{attachment?.dueDate}</div>
            </div>

            <div className="border border-zinc-300 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-3 py-2 font-semibold text-sm">Time remaining</div>
              <div className="px-3 py-3 text-sm">{moment(attachment?.dueDate).fromNow()}</div>
            </div>

            {submissionStatus && (
              <div className="border border-zinc-300 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-3 py-2 font-semibold text-sm">File submissions</div>
                <div className="px-3 py-3 text-sm underline">
                  <a href={submissionStatus?.files?.url} target="main" className="text-blue-500 hover:text-blue-700 break-words">
                    {submissionStatus?.files?.filename}
                  </a>
                </div>
              </div>
            )}

            <div className="border border-zinc-300 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-3 py-2 font-semibold text-sm">Submission comments</div>
              <div className="px-3 py-3 text-sm">{submissionStatus?.remarks || "No Comments"}</div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 mx-auto w-full sm:w-fit mt-4 sm:mt-6">
            {submissionStatus ? (
              <button className="w-full sm:w-auto px-4 sm:px-6 py-3 uppercase bg-[#d1ffd1] text-xs sm:text-sm font-bold rounded">
                Submitted
              </button>
            ) : allowSubmission ? (
              <>
                <button
                  onClick={() =>
                    navigate(`/submission/${id}`, { state: { name: "attachment" } })
                  }
                  className="w-full sm:w-auto px-4 sm:px-6 py-3 uppercase bg-[#e6e6e6] text-xs sm:text-sm font-bold rounded hover:bg-[#d6d6d6] transition-colors"
                >
                  Add Submission
                </button>
                <p className="text-sm sm:text-base text-center">You have not made a submission yet.</p>
              </>
            ) : (
              <>
                <button className="w-full sm:w-auto px-4 sm:px-6 py-3 uppercase bg-[#ffcccc] text-xs sm:text-sm font-bold rounded">
                  Submission Time is Over
                </button>
                <p className="text-sm sm:text-base text-center">You have not made a submission yet.</p>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default StudentAttachment;