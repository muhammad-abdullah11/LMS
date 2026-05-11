import "./app.css"
import { useContext } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import {
  Header,
  Footer,
  AllUsers,
  Profile,
  Login,
  
  // Admin Components
  AdminDashboard,
  AdminUsers,
  AdminCourses,
  AdminDepartments,
  AdminCreateUser,
  AdminAllUsers,
  AdminCreateCourse,
  AdminAllCourses,
  AdminEditCourse,
  AdminViewCourse,
  AdminCreateDepartment,
  AdminAllDepartments,
  AdminViewDepartment,
  AdminEditDepartment,
  AdminAnnouncements,
  AdminCreateAnnouncement,
  AdminAllAnnouncements,
  AdminEditAnnouncement,


  // Student Components
  StudentAllCourses,
  StudentAnnouncements,
  StudentCourse,
  StudentDashboard,
  StudentUserAssignments,
  StudentUserAttendance,
  StudentUserAssignmentSubmission,
  StudentUserGrades,
  StudentAttachment,
  
  // Teacher Components
  TeacherAllCourses,
  TeacherCourse,
  TeacherDashboard,
  TeacherUserAttendance,
  TeacherCourseClass,
  TeacherEditUserAttendance,
  TeacherAssignment,
  TeacherCreateAssignment,
  TeacherAddSession,
  TeacherCreateAttachment,
  TeacherAttachment,
  TeacherEditAssignment,
  TeacherEditAttachment
} from "./Components/Pages/index/index"

import ProtectedRoute from "./Components/Contexts/PageProtectedWrapper"
import { authContext } from "./Components/Contexts/AuthContext";

function AdminRoutes() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

       <Route
          path="/user"
          element={
            <ProtectedRoute>
              <AdminUsers />
            </ProtectedRoute>
          }
        />

       <Route
          path="/create-user"
          element={
            <ProtectedRoute>
              <AdminCreateUser />
            </ProtectedRoute>
          }
        />
       <Route
          path="/all-users"
          element={
            <ProtectedRoute>
              <AdminAllUsers />
            </ProtectedRoute>
          }
        />
  
        <Route
          path="/course"
          element={
            <ProtectedRoute>
              <AdminCourses />
            </ProtectedRoute>
          }
        />

       <Route
          path="/create-course"
          element={
            <ProtectedRoute>
              <AdminCreateCourse />
            </ProtectedRoute>
          }
        />

        <Route
          path="/all-courses"
          element={
            <ProtectedRoute>
              <AdminAllCourses />
            </ProtectedRoute>
          }
        />
  
        <Route
          path="/edit-course/:id"
          element={
            <ProtectedRoute>
              <AdminEditCourse />
            </ProtectedRoute>
          }
        />

          <Route
          path="/course/:id"
          element={
            <ProtectedRoute>
              <AdminViewCourse />
            </ProtectedRoute>
          }
        />
  

        <Route
          path="/department"
          element={
            <ProtectedRoute>
              <AdminDepartments />
            </ProtectedRoute>
          }
        />

       <Route
         path="/department/:id"
          element={
            <ProtectedRoute>
              <AdminViewDepartment />
            </ProtectedRoute>
          }
        />


       <Route
          path="/create-department"
          element={
            <ProtectedRoute>
              <AdminCreateDepartment />
            </ProtectedRoute>
          }
        />

         <Route
          path="/edit-department/:id"
          element={
            <ProtectedRoute>
              <AdminEditDepartment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/all-departments"
          element={
            <ProtectedRoute>
              <AdminAllDepartments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/announcement"
          element={
            <ProtectedRoute>
              <AdminAnnouncements />
            </ProtectedRoute>
          }
        />
        <Route
          path="/all-announcements"
          element={
            <ProtectedRoute>
              <AdminAllAnnouncements />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-announcement"
          element={
            <ProtectedRoute>
              <AdminCreateAnnouncement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-announcement/:id"
          element={
            <ProtectedRoute>
              <AdminEditAnnouncement />
            </ProtectedRoute>
          }
        />


        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <AllUsers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  );
}

function TeacherRoutes() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <TeacherAllCourses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/course/:id"
          element={
            <ProtectedRoute>
              <TeacherCourse />
            </ProtectedRoute>
          }
        />

         <Route
          path="/create-attachment/:id"
          element={
            <ProtectedRoute>
              <TeacherCreateAttachment />
            </ProtectedRoute>
          }
        />

          <Route
          path="/edit-attachment/:id"
          element={
            <ProtectedRoute>
              <TeacherEditAttachment />
            </ProtectedRoute>
          }
        />
   

         <Route
          path="/attachment/:id"
          element={
            <ProtectedRoute>
              <TeacherAttachment />
            </ProtectedRoute>
          }
        />

          <Route
          path="/submission/:id"
          element={
            <ProtectedRoute>
              <StudentUserAssignmentSubmission />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view-assignment/:id"
          element={
            <ProtectedRoute>
              <TeacherAssignment/>
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-session/:id"
          element={
            <ProtectedRoute>
              <TeacherAddSession />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-assignment/:id"
          element={
            <ProtectedRoute>
              <TeacherCreateAssignment/>
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-assignment/:id"
          element={
            <ProtectedRoute>
              <TeacherEditAssignment/>
            </ProtectedRoute>
          }
        />


        <Route
          path="/attendance/:courseId"
          element={
            <ProtectedRoute>
              <TeacherUserAttendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-attendance/:Id"
          element={
            <ProtectedRoute>
              <TeacherEditUserAttendance />
            </ProtectedRoute>
          }
        />

         <Route
          path="/class/:Id"
          element={
            <ProtectedRoute>
              <TeacherCourseClass />
            </ProtectedRoute>
          }
        />


        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  );
}

function StudentRoutes() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/course/:id"
          element={
            <ProtectedRoute>
              <StudentCourse />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attendance/:courseId"
          element={
            <ProtectedRoute>
              <StudentUserAttendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/announcement"
          element={
            <ProtectedRoute>
              <StudentAnnouncements />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assignment/:id"
          element={
            <ProtectedRoute>
              <StudentUserAssignments />
            </ProtectedRoute>
          }
        />
  
        <Route
          path="/attachment/:id"
          element={
            <ProtectedRoute>
              <StudentAttachment />
            </ProtectedRoute>
          }
        />


        <Route
          path="/submission/:id"
          element={
            <ProtectedRoute>
              <StudentUserAssignmentSubmission />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  );
}

function App() {
  const { user } = useContext(authContext);

  // If no user is logged in, show login
  if (!user) {
    return (
      <Router>
        <Header />
        <Routes>
          <Route path="*" element={<Login />} />
        </Routes>
        <Footer />
      </Router>
    );
  }

  // Route based on user role
  const userRole = user?.role?.toLowerCase();

  if (userRole === "admin") {
    return <AdminRoutes />;
  } else if (userRole === "teacher") {
    return <TeacherRoutes />;
  } else if (userRole === "student") {
    return <StudentRoutes />;
  }

  // Fallback for unknown role
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="*" element={<div className="p-8 text-center"><h1>Unknown Role</h1><p>Please contact administrator</p></div>} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App
