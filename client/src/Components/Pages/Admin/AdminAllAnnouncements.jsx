import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Table, Button, Typography, Spin, Empty, Tag } from "antd";
import { toast } from "react-hot-toast";

const { Title, Text } = Typography;

function AdminAllAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Fetch all announcements
  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get("/api/v1/announcements/get-all-announcement", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAnnouncements(res.data?.announcements || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch announcements");
    } finally {
      setLoading(false);
    }
  };

  // Delete announcement
  const handleDelete = async () => {
    try {
      await axios.delete(`/api/v1/announcements/delete-announcement/${deleteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAnnouncements(prev => prev.filter(a => a._id !== deleteId));
      toast.success("Announcement deleted successfully");
      setOpenDeleteDialog(false);
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, [announcements]);

  // Tag color based on title
  const getTagColor = title => {
    if (!title) return "green";
    if (title.toLowerCase().includes("urgent")) return "volcano";
    if (title.toLowerCase().includes("info")) return "geekblue";
    return "green";
  };

  const columns = [
    { title: "Sr No", dataIndex: "srNo", key: "srNo", width: 80 },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: text => <Tag color={getTagColor(text)}>{text}</Tag>,
    },
    { title: "Message", dataIndex: "message", key: "message" },
    {
      title: "Author",
      key: "author",
      render: (_, record) => (
        <div>
          <Text strong>{record.authorName || "-"}</Text>
          <br />
          <Text type="secondary">{record.authorEmail || "-"}</Text>
        </div>
      ),
    },
    { title: "Department", dataIndex: "department", key: "department" },
    {
      title: "Attachment",
      key: "attachment",
      render: (_, record) =>
        record.attachment ? (
          <a href={record.attachment} target="_blank" rel="noreferrer">
            <img
              src={record.attachment}
              alt="attachment"
              className="w-16 h-16 object-cover rounded border"
            />
          </a>
        ) : (
          <Text type="secondary">No File</Text>
        ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex flex-wrap gap-2">
          <Button
            type="primary"
            danger
            size="small"
            onClick={() => {
              setDeleteId(record._id);
              setOpenDeleteDialog(true);
            }}
          >
            Delete
          </Button>
          <Button
            type="primary"
            size="small"
            onClick={() => navigate(`/edit-announcement/${record._id}`)}
          >
            Edit
          </Button>
        </div>
      ),
    },
  ];

  const tableData = announcements.map((a, i) => ({
    key: a._id,
    srNo: i + 1,
    title: a.title,
    message: a.message?.slice(0, 50) + (a.message?.length > 50 ? "..." : ""),
    authorName: a.author?.fullName,
    authorEmail: a.author?.email,
    department: a.department?.name,
    attachment: a.attachments?.[0]?.url || null,
    _id: a._id,
  }));

  return (
    <section className="px-4 py-6 w-full max-w-6xl mx-auto">
      <Title level={2} className="mb-4 text-center">
        All Announcements
      </Title>

      {loading ? (
        <div className="flex justify-center py-10">
          <Spin size="large" />
        </div>
      ) : announcements.length === 0 ? (
        <Empty description="No announcements found" className="py-10" />
      ) : (
        <Table
          dataSource={tableData}
          columns={columns}
          pagination={{ pageSize: 5 }}
          bordered
          rowKey="key"
          scroll={{ x: 800 }}
          className="shadow-lg rounded-lg overflow-hidden"
        />
      )}

      {openDeleteDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <div className="bg-white w-full max-w-sm mx-4 p-6 rounded-lg shadow-lg animate-fadeIn">
            <h2 className="text-xl font-semibold mb-4">Confirm Delete</h2>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete this announcement? This action
              cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
              <Button type="primary" danger onClick={handleDelete}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminAllAnnouncements;
