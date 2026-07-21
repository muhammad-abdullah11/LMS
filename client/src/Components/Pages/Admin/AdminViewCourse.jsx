import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Avatar, List, Tag, Spin, Typography, Divider } from "antd";
import { UserOutlined, FileOutlined } from "@ant-design/icons";
import axios from "axios";

const { Title, Text, Paragraph } = Typography;

function AdminViewCourse() {
  const { id } = useParams();
  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get(`/api/v1/courses/get-course-admin/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => {
        if (res.data.success) setCourseData(res.data.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return <Spin tip="Loading..." className="w-full text-center mt-20" />;

  if (!courseData)
    return (
      <Text type="danger" className="block text-center mt-20">
        Course not found
      </Text>
    );

  const { course, assignments, attachments } = courseData;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <Card className="shadow-sm">
        <Title level={3}>
          {course.title} ({course.courseCode}){" "}
          <Tag color={course.isActive ? "green" : "red"}>
            {course.isActive ? "Active" : "Inactive"}
          </Tag>
        </Title>
        <Paragraph>{course.description || "No description provided."}</Paragraph>
        <Text>Department: {course.department?.name || "N/A"}</Text>
        <br />
        <Text>
          Semester: {course.semester?.length ? course.semester.join(", ") : "N/A"}
        </Text>
      </Card>

      <Divider />

      {course.instructor ? (
        <Card title="Instructor" bordered>
          <List.Item>
            <List.Item.Meta
              avatar={
                <Avatar
                  src={course.instructor.profilePic}
                  icon={<UserOutlined />}
                  size="large"
                />
              }
              title={course.instructor.fullName}
              description={course.instructor.email}
            />
          </List.Item>
        </Card>
      ) : (
        <Text type="secondary">No instructor assigned</Text>
      )}

      {course.enrolledStudents?.length ? (
        <Card title={`Enrolled Students (${course.enrolledStudents.length})`} bordered>
          <List
            itemLayout="horizontal"
            dataSource={course.enrolledStudents}
            renderItem={(student) => (
              <List.Item key={student._id}>
                <List.Item.Meta
                  avatar={
                    <Avatar
                      src={student.profilePic}
                      icon={<UserOutlined />}
                      size="large"
                    />
                  }
                  title={student.fullName}
                  description={student.email}
                />
              </List.Item>
            )}
          />
        </Card>
      ) : (
        <Text type="secondary">No students enrolled</Text>
      )}

      <Divider />

      {assignments?.length ? (
        <Card title={`Assignments (${assignments.length})`} bordered>
          <List
            itemLayout="vertical"
            dataSource={assignments}
            renderItem={(a) => (
              <List.Item key={a._id} className="space-y-2">
                <Title level={5}>{a.title}</Title>
                <Paragraph>{a.description || "No description provided."}</Paragraph>
                <Text>
                  Due: {a.dueDate ? new Date(a.dueDate).toLocaleDateString() : "N/A"}
                </Text>
                <br />
                {a.attachments?.url && (
                  <a href={a.attachments.url} target="_blank" rel="noreferrer">
                    <FileOutlined /> {a.attachments.filename}
                  </a>
                )}
                {a.submissions?.length ? (
                  <List
                    size="small"
                    header={<Text strong>Submissions</Text>}
                    dataSource={a.submissions}
                    renderItem={(s) => (
                      <List.Item key={s._id}>
                        <Text>{s.student?.fullName}:</Text>{" "}
                        {s.files?.url && (
                          <a href={s.files.url} target="_blank" rel="noreferrer">
                            {s.files.filename}
                          </a>
                        )}
                      </List.Item>
                    )}
                  />
                ) : (
                  <Text type="secondary">No submissions</Text>
                )}
              </List.Item>
            )}
          />
        </Card>
      ) : (
        <Text type="secondary">No assignments available</Text>
      )}

      <Divider />

      {attachments?.length ? (
        <Card title={`Attachments (${attachments.length})`} bordered>
          <List
            itemLayout="vertical"
            dataSource={attachments}
            renderItem={(att) => (
              <List.Item key={att._id} className="space-y-2">
                <Title level={5}>{att.title}</Title>
                <Paragraph>{att.description || "No description provided."}</Paragraph>
                {att.files?.length ? (
                  att.files.map(
                    (f, idx) =>
                      f.fileUrl && (
                        <div key={idx}>
                          <a href={f.fileUrl} target="_blank" rel="noreferrer">
                            <FileOutlined /> {f.fileName || "File"}
                          </a>
                        </div>
                      )
                  )
                ) : (
                  <Text type="secondary">No files</Text>
                )}
              </List.Item>
            )}
          />
        </Card>
      ) : (
        <Text type="secondary">No attachments available</Text>
      )}
    </div>
  );
}

export default AdminViewCourse;
