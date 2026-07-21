import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const DataContext = createContext({
  users: null,
  courses: null,
  departments: null,
  instructors:null,
  loading: true,
  error: null,
});

function DataProvider({ children }) {
  const [users, setUsers] = useState(null);
  const [courses, setCourses] = useState(null);
  const [departments, setDepartments] = useState(null);
  const [instructors,setInstructors] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAllData = async () => {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

    if (!token || role !== "admin") {
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get("/api/v1/user/get-all-info",{
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      const { users,instructors, courses, departments } = res.data.data;
      setUsers(users);
      setCourses(courses);
      setDepartments(departments);
      setInstructors(instructors);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching context data:", err);
      setError("Failed to load data");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []); 

  return (
    <DataContext.Provider
      value={{
        users,
        courses,
        departments,
        instructors,
        loading,
        error,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export default DataProvider;
