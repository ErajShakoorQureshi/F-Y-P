import React, { useState, useEffect } from "react";
import { Form, Input, Button, Card, Alert } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { sendMessage } from "../../Services/user.services";

const { TextArea } = Input;

export default function GetInTouch() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const onFinish = async (values) => {
    setLoading(true);
    setAlert({ type: "", message: "" });

    try {
      const response = await sendMessage(values);

      setAlert({
        type: "success",
        message:
          response?.data?.message ||
          "Your message has been sent successfully! ✅",
      });

      form.resetFields();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error?.response?.data?.message ||
          "Failed to send message. Please try again later ❌",
      });
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (alert.message) {
      const timer = setTimeout(
        () => setAlert({ type: "", message: "" }),
        3000
      );
      return () => clearTimeout(timer);
    }
  }, [alert]);

  const inputStyle = {
    backgroundColor: "#374151",
    color: "white",
    border: "1px solid #4b5563",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#111827",
        color: "white",
        padding: "2rem 1rem",
      }}
      id="contact"
    >
      <div style={{ maxWidth: "80rem", margin: "0 auto" }}>
        <div
          className="contact-header"
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              marginBottom: "1rem",
              lineHeight: "1.2",
            }}
          >
            Get In Touch
          </h1>
          <p
            style={{
              color: "#9ca3af",
              maxWidth: "48rem",
              margin: "0 auto",
              fontSize: "1.125rem",
              lineHeight: "1.75rem",
            }}
          >
            Ready to revolutionize criminal identification in your organization?
            Contact us to learn more about CrimeFace and schedule a demo.
          </p>
        </div>

        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <div>
            <Card
              style={{
                backgroundColor: "#1f2937",
                borderColor: "#374151",
                color: "white",
              }}
            >
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  marginBottom: "1.5rem",
                  color: "white",
                }}
              >
                Contact Information
              </h2>

              <div style={{ marginBottom: "1rem", color: "white" }}>
                <MailOutlined style={{ color: "#14b8a6", marginRight: 8 }} />
                info@crimeface.com
              </div>

              <div style={{ marginBottom: "1rem", color: "white" }}>
                <PhoneOutlined style={{ color: "#14b8a6", marginRight: 8 }} />
                +1 (800) 555-1234
              </div>

              <div style={{ color: "white" }}>
                <EnvironmentOutlined
                  style={{ color: "#14b8a6", marginRight: 8 }}
                />
                123 Security Ave, Tech City, USA
              </div>
            </Card>
          </div>

          <div>
            <Card
              style={{
                backgroundColor: "#1f2937",
                borderColor: "#374151",
              }}
            >
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  marginBottom: "1.5rem",
                  color: "white",
                }}
              >
                Send us a Message
              </h2>

              {alert.message && (
                <Alert
                  message={alert.message}
                  type={alert.type}
                  showIcon
                  closable
                  style={{ marginBottom: "1rem" }}
                />
              )}

              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                requiredMark={false}
              >
                <Form.Item
                  label={<span style={{ color: "white" }}>Full Name *</span>}
                  name="fullName"
                  rules={[
                    { required: true, message: "Please enter your full name" },
                  ]}
                >
                  <Input
                    size="large"
                    style={inputStyle}
                    placeholder="Enter your full name"
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ color: "white" }}>Email Address *</span>}
                  name="email"
                  rules={[
                    { required: true, message: "Please enter your email" },
                    { type: "email", message: "Please enter a valid email" },
                  ]}
                >
                  <Input
                    size="large"
                    style={inputStyle}
                    placeholder="Enter your email"
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ color: "white" }}>Organization</span>}
                  name="organization"
                >
                  <Input
                    size="large"
                    style={inputStyle}
                    placeholder="Enter organization"
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ color: "white" }}>Message *</span>}
                  name="message"
                  rules={[
                    { required: true, message: "Please enter your message" },
                  ]}
                >
                  <TextArea
                    rows={4}
                    style={inputStyle}
                    placeholder="Enter your message"
                  />
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    icon={<SendOutlined />}
                    loading={loading}
                    style={{
                      width: "100%",
                      backgroundColor: "#14b8a6",
                      border: "none",
                    }}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
