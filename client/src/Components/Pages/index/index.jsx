import Header from "../Common/Header";
import Footer from "../Common/Footer";
import Login from "../Common/Login";
import AllUsers from "../Common/AllUsers";
import Profile from "../Common/Profile";

// Students (prefixed)
import StudentAllCourses from "../Students/StudentAllCourses";
import StudentAnnouncements from "../Students/StudentAnnouncements";
import StudentCourse from "../Students/StudentCourse";
import StudentDashboard from "../Students/StudentDashboard";
import StudentUserGrades from "../Students/StudentUserGrades";
import StudentUserAssignments from "../Students/StudentUserAssignments";
import StudentUserAttendance from "../Students/StudentUserAttendance";
import StudentUserAssignmentSubmission from "../Students/StudentUserAssignmentSubmission";
import StudentAttachment from "../Students/StudentAttachment";

// Teachers (prefixed)
import TeacherAllCourses from "../Teacher/TeacherAllCourses";
import TeacherCourse from "../Teacher/TeacherCourse";
import TeacherCreateAssignment from "../Teacher/TeacherCreateAssignment";
import TeacherDashboard from "../Teacher/TeacherDashboard";
import TeacherUserAttendance from "../Teacher/TeacherUserAttendance";
import TeacherAssignment from "../Teacher/TeacherAssignment";
import TeacherEditAssignment from "../Teacher/TeacherEditAssignment";
import TeacherCourseClass from "../Teacher/TeacherCourseClass";
import TeacherEditUserAttendance from "../Teacher/TeacherEditUserAttendance";
import TeacherAddSession from "../Teacher/TeacherAddSession";
import TeacherCreateAttachment from "../Teacher/TeacherCreateAttachment";
import TeacherAttachment from "../Teacher/TeacherAttachment";
import TeacherEditAttachment from "../Teacher/TeacherEditAttachment";

// Admin
import AdminDashboard from "../Admin/AdminDashboard";
import AdminUsers from "../Admin/AdminUsers";
import AdminCourses from "../Admin/AdminCourses";
import AdminDepartments from "../Admin/AdminDepartments";
import AdminCreateUser from "../Admin/AdminCreateUser";
import AdminAllUsers from "../Admin/AdminAllUsers";
import AdminCreateCourse from "../Admin/AdminCreateCourse"
import AdminAllCourses from "../Admin/AdminAllCourses";
import AdminEditCourse from "../Admin/AdminEditCourse";
import AdminViewCourse from "../Admin/AdminViewCourse";
import AdminCreateDepartment from "../Admin/AdminCreateDepartment";
import AdminAllDepartments from "../Admin/AdminAllDepartments";
import AdminViewDepartment from "../Admin/AdminViewDepartment";
import AdminEditDepartment from "../Admin/AdminEditDepartment";
import AdminAnnouncements from "../Admin/AdminAnnouncements";
import AdminAllAnnouncements from "../Admin/AdminAllAnnouncements";
import AdminCreateAnnouncement from "../Admin/AdminCreateAnnouncement";
import AdminEditAnnouncement from "../Admin/AdminEditAnnouncement";


// Exports
export {
  Header,
  Footer,
  Login,
  AllUsers,
  Profile,

  //admin exports (prefixed)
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


  // Student exports (prefixed)
  StudentAllCourses,
  StudentAnnouncements,
  StudentCourse,
  StudentDashboard,
  StudentUserGrades,
  StudentUserAssignments,
  StudentUserAttendance,
  StudentUserAssignmentSubmission,
  StudentAttachment,
  // Teacher exports (prefixed)
  TeacherAllCourses,
  TeacherCourse,
  TeacherCreateAssignment,
  TeacherDashboard,
  TeacherUserAttendance,
  TeacherAssignment,
  TeacherCourseClass,
  TeacherEditUserAttendance,
  TeacherAddSession,
  TeacherCreateAttachment,
  TeacherAttachment,
  TeacherEditAssignment,
  TeacherEditAttachment

}