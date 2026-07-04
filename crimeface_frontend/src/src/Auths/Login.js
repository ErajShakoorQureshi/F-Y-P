import React, { useState } from "react";
import { Form, Input, Button, Typography, Row, Col, Alert } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../Auths/logo.png";
import { loginUser } from "../Services/user.services";
import { useAuthContext } from "../contexts/AuthContext";

const { Title } = Typography;
const initialState = { email: "", password: "" };

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuthContext();
  const [state, setState] = useState(initialState);
  const [isProcessing, setIsProcessing] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setState((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleLogin = async () => {
    try {
      setIsProcessing(true);
      setAlert({ type: "", message: "" });
      const { email, password } = state;

      if (!email || !password) {
        setAlert({
          type: "error",
          message: "Please enter both email and password",
        });
        setIsProcessing(false);
        return;
      }

      const res = await loginUser({ email, password });

      if (res?.token) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("user", JSON.stringify(res.user));
        login(res.user);
        setAlert({
          type: "success",
          message: `Welcome back, ${res.user.fullName}! Redirecting...`,
        });

        setTimeout(() => {
          if (res.user.role === "admin") navigate("/admin-dashboard", { replace: true });
          else navigate("/", { replace: true });
        }, 1000);
      } else {
        setAlert({ type: "error", message: res?.message || "Login failed." });
      }
    } catch (error) {
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Something went wrong.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #07101d 0%, #0a1528 50%, #071222 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "stretch",
          width: "100%",
          maxWidth: "1000px",
          gap: "30px",
        }}
      >
        {/* Left Side */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          style={{
            flex: "1 1 45%",
            color: "#e5e7eb",
            background: "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Circular Logo */}
          <div
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "20px",
            }}
          >
            <img
              src={logo}
              alt="CrimeFace Logo"
              style={{
                width: "120%", // Increased size
                height: "120%",
                objectFit: "contain",
              }}
            />
          </div>

          <h1 style={{ fontSize: "2.2rem", fontWeight: "700", marginBottom: "20px", color: "#10b981" }}>
            Welcome to CrimeFace
          </h1>
          <p style={{ fontSize: "1rem", lineHeight: "1.7", color: "#cbd5e1", textAlign: "center" }}>
            Securely sign in to access your dashboard, case tracking, and intelligent facial recognition tools.
          </p>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          style={{
            flex: "1 1 45%",
            background: "rgba(255, 255, 255, 0.1)",
            borderRadius: "16px",
            padding: "35px 30px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            backdropFilter: "blur(15px)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="login-form">
            <Title level={2} style={{ color: "#10b981", textAlign: "center" }}>
              Sign In
            </Title>

            {alert.message && <Alert message={alert.message} type={alert.type} showIcon className="mb-4" />}

            <Form layout="vertical">
              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item label={<span style={{ color: "#cbd5e1" }}>Email</span>} name="email">
                    <Input
                      type="email"
                      name="email"
                      value={state.email}
                      onChange={handleChange}
                      size="large"
                      placeholder="Enter your email"
                      style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#e5e7eb" }}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label={<span style={{ color: "#cbd5e1" }}>Password</span>} name="password">
                    <Input.Password
                      name="password"
                      value={state.password}
                      onChange={handleChange}
                      size="large"
                      placeholder="Enter your password"
                      style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#e5e7eb" }}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Button type="primary" size="large" block loading={isProcessing} onClick={handleLogin} style={{ backgroundColor: "#10b981", border: "none", fontWeight: "600" }}>
                    Login
                  </Button>
                </Col>
                <Col span={24}>
                  <p style={{ textAlign: "center", color: "#e5e7eb", marginTop: "15px" }}>
                    Don’t have an account? <Link to="/auth/register" style={{ color: "#10b981" }}>Register</Link>
                  </p>
                </Col>
              </Row>
            </Form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
