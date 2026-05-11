import React, { useState, useContext } from 'react';
import { FaFileArrowDown } from "react-icons/fa6"; import { FaFileCode } from "react-icons/fa"; import { FaFileArchive } from "react-icons/fa"; import { FaRegFileAlt } from "react-icons/fa";
import axios from "axios";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { authContext } from "../../Contexts/AuthContext";
import {toast} from 'react-hot-toast'

function StudentUserAssignmentSubmission() {
  
  const [file, setFile] = useState(null);
  const [remarks, setRemarks] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const { id } = useParams();
  const { user } = useContext(authContext);
  const navigate = useNavigate();
  
  const { state } = useLocation();

const submitForm = async (url) => {
  setLoading(true);

  const formData = new FormData();
  formData.append("remarks", remarks);
  formData.append("fileName", fileName);
  formData.append("at", file);

  try {
    const res = await axios.post(url, formData,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
    toast.success(res.data.message);
  } catch (error) {
    console.error(error);
    alert("Error in file submission");
  } finally {
    setLoading(false);
    navigate(-1)
  }
};

const assignmentSubmission = () => {
  return submitForm(`/api/v1/assignments/assignment-submissions/${id}/${user._id}`);
};

const attachmentSubmission = () => {
  return submitForm(`/api/v1/attachment/attachment-submissions/${id}/${user._id}`);
};

const teacherAddNewFileAttachment = () => {
  return submitForm(`/api/v1/attachment/edit-attachment/${id}`);
};


const submission = async (e) => {
  e.preventDefault();

  if (state?.name === "attachment") {
    await attachmentSubmission();
  }else if(state?.name === "addFile"){
    await teacherAddNewFileAttachment();
  } 
  else {
    await assignmentSubmission();
  }
};

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (!dropped) return;
    
    setFile(dropped);
    setFileName(dropped.name);
  };

  const handleInputChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setFileName(selected.name);
  };

  return (
   <div className="bg-gray-200 p-3 sm:p-5 md:p-7">
  <div className="bg-gray-300 p-4 sm:p-6 flex flex-col sm:flex-row gap-4 w-full">

    <h3 className="w-full sm:w-[20%] font-semibold text-lg">
      File submissions
    </h3>

    <form
      onSubmit={submission}
      className="border p-4 sm:p-6 md:p-7 w-full sm:w-[80%] space-y-5 bg-white"
    >
      <label className="flex flex-col">
        <span className="text-xs text-gray-500">*optional</span>
        <span className="font-bold">Assignment Remarks</span>
        <input
          type="text"
          placeholder="Remark?"
          className="my-2 px-3 py-2 outline rounded-sm border"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />
      </label>

      <label className="flex flex-col">
        <span className="text-xs text-gray-500">*optional</span>
        <span className="font-bold">File Name</span>
        <input
          type="text"
          placeholder="File name?"
          className="my-2 px-3 py-2 outline rounded-sm border"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
        />
      </label>

      <div
        className="border h-48 sm:h-52 rounded-sm cursor-pointer flex flex-col"
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => document.getElementById("fileInput").click()}
      >
        <div className="flex text-2xl sm:text-3xl p-3 border-b gap-2">
          <FaFileArrowDown />
          <FaFileCode />
          <FaFileArchive />
        </div>

        <div className="flex flex-col justify-center items-center h-full text-xl sm:text-2xl px-3 text-center">
          <FaRegFileAlt />

          {file ? (
            <p className="text-green-700 text-sm mt-3 break-words">
              Selected: {file.name}
            </p>
          ) : (
            <p className="text-gray-600 text-sm mt-3">
              Drag & drop any file here <br /> or click to upload
            </p>
          )}
        </div>

        <input
          id="fileInput"
          type="file"
          className="hidden"
          onChange={handleInputChange}
        />
      </div>

      <p className="text-sm">
        Accepted file types: <b>All files allowed</b>
      </p>

      <div className="flex flex-col sm:flex-row gap-2">
        <button
          type="submit"
          className="rounded-sm px-4 py-2 bg-[#2b4e84] text-white uppercase text-sm"
        >
          {loading ? "Submitting..." : "Save changes"}
        </button>

        <button
          type="button"
          className="rounded-sm px-4 py-2 bg-[#2b4e84] text-white uppercase text-sm"
          onClick={() => window.history.back()}
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
</div>

  );
}

export default StudentUserAssignmentSubmission;
