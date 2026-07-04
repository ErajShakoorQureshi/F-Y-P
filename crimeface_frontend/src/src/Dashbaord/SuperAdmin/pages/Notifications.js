import React, { useEffect, useState } from "react";
import {
  Card,
  List,
  Avatar,
  Button,
  Typography,
  Tag,
  Spin,
  message,
  Popconfirm,
} from "antd";
import {
  BellOutlined,
 
  DeleteOutlined,
 
} from "@ant-design/icons";
import Layout from "../Layout";
import {
  getAllNotifications,
  markNotificationAsRead,
  deleteAllNotifications,
  deleteNotificationById,
} from "../../../Services/superadmin.services";

const { Title, Text } = Typography;

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [marking, setMarking] = useState(false);
  const [deleting, setDeleting] = useState(false);


  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await getAllNotifications();
      setNotifications(res?.data?.notifications || []);
    } catch (error) {
      console.error(error);
      message.error("❌ Failed to fetch notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);


  const handleMarkAsRead = async (id) => {
    try {
      setMarking(true);
      await markNotificationAsRead(id);
      message.success("✅ Notification marked as read");
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
      getAllNotifications();
    } catch (error) {
      console.error(error);
      message.error("❌ Failed to update notification");
    } finally {
      setMarking(false);
    }
  };


  const handleMarkAllAsRead = async () => {
    try {
      setMarking(true);
      const unread = notifications.filter((n) => !n.isRead);
      await Promise.all(unread.map((n) => markNotificationAsRead(n._id)));
      message.success("✅ All notifications marked as read");
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      getAllNotifications();
    } catch (error) {
      console.error(error);
      message.error("❌ Failed to mark all as read");
    } finally {
      setMarking(false);
    }
  };


  const handleDeleteById = async (id) => {
    try {
      setDeleting(true);
      await deleteNotificationById(id);
      message.success("🗑️ Notification deleted successfully");
      setNotifications((prev) => prev.filter((n) => n._id !== id));
      getAllNotifications();
    } catch (error) {
      console.error(error);
      message.error("❌ Failed to delete notification");
    } finally {
      setDeleting(false);
    }
  };

 
  const handleDeleteAll = async () => {
    try {
      setDeleting(true);
      await deleteAllNotifications();
      message.success("🧹 All notifications deleted successfully");
      setNotifications([]);
    } catch (error) {
      console.error(error);
      message.error("❌ Failed to delete all notifications");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Layout>
      <div style={{ padding: "2rem" }}>
        <Card
          style={{
            background: "#0b1220",
            border: "1px solid #1e293b",
            boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
          }}
        >
         
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <Title level={3} style={{ color: "#10b981", margin: 0 }}>
              <BellOutlined style={{ marginRight: 8 }} />
              Notifications
            </Title>

            {notifications.length > 0 && (
              <div style={{ display: "flex", gap: "10px" }}>
                <Button
                  type="primary"
                  onClick={handleMarkAllAsRead}
                  loading={marking}
                  style={{
                    backgroundColor: "#10b981",
                    border: "none",
                  }}
                >
                  Mark All as Read
                </Button>

                <Popconfirm
                  title="Delete All Notifications"
                  description="Are you sure you want to delete all notifications?"
                  okText="Yes, delete all"
                  cancelText="Cancel"
                  onConfirm={handleDeleteAll}
                  okButtonProps={{ danger: true }}
                >
                  <Button
                    type="primary"
                    danger
                    icon={<DeleteOutlined />}
                    loading={deleting}
                  >
                    Delete All
                  </Button>
                </Popconfirm>
              </div>
            )}
          </div>

          
          {loading ? (
            <div style={{ textAlign: "center", padding: "50px 0" }}>
              <Spin tip="Loading notifications..." />
            </div>
          ) : notifications.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "50px 0",
                color: "#9ca3af",
              }}
            >
              <BellOutlined style={{ fontSize: "3rem", color: "#374151" }} />
              <p>No notifications available</p>
            </div>
          ) : (
            <List
              itemLayout="horizontal"
              dataSource={notifications}
              renderItem={(item) => (
                <List.Item
                  style={{
                    background: item.isRead
                      ? "rgba(255,255,255,0.05)"
                      : "#132035",
                    marginBottom: 10,
                    borderRadius: 10,
                    padding: "15px 20px",
                    transition: "0.3s",
                  }}
                  actions={[
                    !item.isRead && (
                      <Button
                        type="link"
                        onClick={() => handleMarkAsRead(item._id)}
                        style={{ color: "#10b981" }}
                        loading={marking}
                      >
                        Mark as Read
                      </Button>
                    ),
                    <Popconfirm
                      title="Delete Notification"
                      description="Are you sure you want to delete this notification?"
                      okText="Yes"
                      cancelText="No"
                      onConfirm={() => handleDeleteById(item._id)}
                      okButtonProps={{ danger: true }}
                    >
                      <Button
                        type="link"
                        danger
                        icon={<DeleteOutlined />}
                        loading={deleting}
                      >
                        Delete
                      </Button>
                    </Popconfirm>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={
                      <Avatar
                        style={{
                          backgroundColor: item.isRead
                            ? "#64748b"
                            : "#10b981",
                        }}
                        icon={<BellOutlined />}
                      />
                    }
                    title={
                      <Text style={{ color: "white", fontWeight: 600 }}>
                        {item.title || "System Notification"}
                      </Text>
                    }
                    description={
                      <div>
                        <Text style={{ color: "#cbd5e1" }}>
                          {item.message}
                        </Text>
                        <div style={{ marginTop: 6 }}>
                          <Tag color={item.isRead ? "default" : "green"}>
                            {item.isRead ? "Read" : "Unread"}
                          </Tag>
                          <Text style={{ color: "#9ca3af", marginLeft: 8 }}>
                            {new Date(item.createdAt).toLocaleString()}
                          </Text>
                        </div>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </Card>
      </div>
    </Layout>
  );
};

export default Notifications;
