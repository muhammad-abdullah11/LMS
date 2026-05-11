import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast} from 'react-hot-toast'

function TeacherAddSession() {


  const [className, setClassName] = useState("");
  const [date, setDate] = useState("");

  const [startHour, setStartHour] = useState("01");
  const [startMinute, setStartMinute] = useState("05");
  const [startPeriod, setStartPeriod] = useState("AM");

  const [endHour, setEndHour] = useState("01");
  const [endMinute, setEndMinute] = useState("05");
  const [endPeriod, setEndPeriod] = useState("AM");

  const { id } = useParams();
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
    const token = localStorage.getItem("token");

  const minuteInterval = 5;
  const hours = Array.from({ length: 12 }, (_, i) =>
    String(i + 1).padStart(2, "0")
  );

  const minutes = Array.from(
    { length: Math.floor((60 - minuteInterval) / minuteInterval) + 1 },
    (_, i) => String((i + 1) * minuteInterval).padStart(2, "0")
  );

  const periods = ["AM", "PM"];

  const handleSubmit = async (e) => {
  e.preventDefault(); 

  const startTime = `${startHour}:${startMinute} ${startPeriod}`;
  const endTime = `${endHour}:${endMinute} ${endPeriod}`;

  const sessionData = {
    className,
    course: id,
    instructor: userId,
    date,
    startTime,
    endTime,
  };

  try {
    const res = await axios.post("/api/v1/classes/craete-new", sessionData,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
    toast.success(res.data.message);
    navigate(-1)
  } catch (error) {
    console.error(error.response?.data || error);
    toast.success("Error adding session");
  }
};

  return (
   <div className="px-4 sm:px-6 py-6 border border-zinc-300 m-2 sm:m-4 rounded-xl">
  <h1 className="font-bold text-xl sm:text-2xl text-[#2b4e84] mb-6">
    Add Session
  </h1>

  <form
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start"
    onSubmit={handleSubmit}
  >
    <div className="flex flex-col">
      <label className="font-bold mb-1">Class Name</label>
      <input
        required
        value={className}
        onChange={(e) => setClassName(e.target.value)}
        type="text"
        placeholder="Class Name?"
        className="px-3 py-2 border rounded-lg"
      />
    </div>

    <div className="flex flex-col">
      <label className="font-bold mb-1">Date</label>
      <input
        required
        value={date}
        onChange={(e) => setDate(e.target.value)}
        type="date"
        className="px-3 py-2 border rounded-lg"
      />
    </div>

    <div className="flex flex-col sm:col-span-2 lg:col-span-1">
      <label className="font-bold mb-1">Time</label>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        {/* Start */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold">Start</span>

          <select
            required
            value={startHour}
            onChange={(e) => setStartHour(e.target.value)}
            className="border rounded-lg px-2 py-1"
          >
            {hours.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>

          <select
            required
            value={startMinute}
            onChange={(e) => setStartMinute(e.target.value)}
            className="border rounded-lg px-2 py-1"
          >
            {minutes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <select
            value={startPeriod}
            onChange={(e) => setStartPeriod(e.target.value)}
            className="border rounded-lg px-2 py-1"
          >
            {periods.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold">End</span>

          <select
            value={endHour}
            onChange={(e) => setEndHour(e.target.value)}
            className="border rounded-lg px-2 py-1"
          >
            {hours.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>

          <select
            value={endMinute}
            onChange={(e) => setEndMinute(e.target.value)}
            className="border rounded-lg px-2 py-1"
          >
            {minutes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <select
            value={endPeriod}
            onChange={(e) => setEndPeriod(e.target.value)}
            className="border rounded-lg px-2 py-1"
          >
            {periods.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>

    <button
      type="submit"
      className="col-span-1 sm:col-span-2 lg:col-span-3 mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
    >
      Add Session
    </button>
  </form>
</div>

  );
}

export default TeacherAddSession;
