import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaPaperclip } from "react-icons/fa";

function StudentAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const token = localStorage.getItem("token");

  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get(
        `/api/v1/announcements/get-all-announcements`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setAnnouncements(res.data.announcements || []);
    } catch (error) {
      console.error("Error fetching announcements", error);
      alert("Failed to load announcements.");
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  return (
    <div className="px-4 sm:px-5 md:px-6 lg:px-8 py-4 sm:py-5">
      {/* Header */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#2b4e84] mb-1 sm:mb-2">
        Announcements
      </h2>
      <p className="text-sm sm:text-base text-gray-500 mb-4 sm:mb-5">
        General news and important updates
      </p>

      {announcements?.length > 0 ? (
        announcements.map((ann) => (
          <div
            key={ann._id}
            className="mb-4 sm:mb-5 rounded-lg sm:rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 bg-white p-4 sm:p-5 md:p-6"
          >
            {ann?.attachments?.length > 0 && (
              <div className="mb-3 sm:mb-4 p-3 sm:p-4 bg-[#f5f7fa] rounded-lg flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                <FaPaperclip 
                  size={16} 
                  className="text-[#2b4e84] flex-shrink-0 sm:w-[18px] sm:h-[18px]" 
                />
                <div className="flex-1 min-w-0">
                  <strong className="block text-sm sm:text-base mb-1">Attachment:</strong>
                  <a
                    href={ann.attachments[0].url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#2b4e84] font-semibold hover:underline text-sm sm:text-base break-words"
                  >
                    {ann.attachments[0].filename}
                  </a>
                </div>
              </div>
            )}

            <h4 className="text-base sm:text-lg md:text-xl font-bold text-[#2b4e84] mt-0 mb-2 sm:mb-3">
              {ann.title}
            </h4>

            <p className="text-sm sm:text-base text-gray-700 text-justify leading-relaxed mb-0">
              {ann.message}
            </p>
          </div>
        ))
      ) : (
        <div className="text-center py-8 sm:py-12 text-gray-500">
          <p className="text-sm sm:text-base">No announcements available</p>
        </div>
      )}
    </div>
  );
}

export default StudentAnnouncements;