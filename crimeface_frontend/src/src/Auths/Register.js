import React, { useState } from "react";
import { Form, Input, Button, Typography, Alert } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../Auths/logo.png";
import { registerUser } from "../Services/user.services";

const { Title } = Typography;

const Register = () => {
  const navigate = useNavigate();
  const [state, setState] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const [isProcessing, setIsProcessing] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "", visible: false });

  const handleChange = (e) => setState((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleRegister = async () => {
    const { fullName, email, password, confirmPassword } = state;
    if (!fullName || !email || !password || !confirmPassword) return showAlert("warning", "⚠️ Please fill all fields");
    if (password !== confirmPassword) return showAlert("error", "❌ Passwords do not match");

    setIsProcessing(true);
    try {
      const res = await registerUser({ fullName, email, password, confirmPassword });
      showAlert("success", res?.message || "🎉 Registration successful!");
      setTimeout(() => navigate("/auth/login"), 1500);
    } catch (error) {
      showAlert("error", error?.response?.data?.message || "❌ Registration failed!");
    } finally { setIsProcessing(false); }
  };

  const showAlert = (type, message) => {
    setAlert({ type, message, visible: true });
    setTimeout(() => setAlert({ type: "", message: "", visible: false }), 3000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #07101d, #0a1528, #071222)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "stretch", width: "100%", maxWidth: "1000px", gap: "30px" }}>
        {/* LEFT SIDE */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ flex: "1 1 45%", color: "#e5e7eb", borderRadius: "16px", padding: "40px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 8px 32px rgba(0,0,0,0.4)", backdropFilter: "blur(10px)", textAlign: "center" }}
        >
          <div style={{ width: "100px", height: "100px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <img src={logo} alt="CrimeFace Logo" style={{ width: "120%", height: "120%", objectFit: "contain" }} />
          </div>
          <h1 style={{ color: "#10b981", fontWeight: "700" }}>Join CrimeFace Today</h1>
          <p style={{ color: "#cbd5e1" }}>Create your account to access AI-powered crime tracking and identity verification.</p>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ flex: "1 1 45%", background: "rgba(255,255,255,0.1)", borderRadius: "16px", padding: "35px 30px", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 8px 32px rgba(0,0,0,0.4)", backdropFilter: "blur(15px)" }}
        >
          <Title level={2} style={{ color: "#10b981", textAlign: "center" }}>Create Account</Title>
          {alert.visible && <Alert message={alert.message} type={alert.type} showIcon closable style={{ marginBottom: "20px", borderRadius: "8px", textAlign: "center" }} />}
          <Form layout="vertical">
            <Form.Item label={<span style={{ color: "#cbd5e1" }}>Full Name</span>}><Input name="fullName" value={state.fullName} onChange={handleChange} size="large" placeholder="Enter full name" style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#e5e7eb" }} /></Form.Item>
            <Form.Item label={<span style={{ color: "#cbd5e1" }}>Email</span>}><Input name="email" type="email" value={state.email} onChange={handleChange} size="large" placeholder="Enter email" style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#e5e7eb" }} /></Form.Item>
            <Form.Item label={<span style={{ color: "#cbd5e1" }}>Password</span>}><Input.Password name="password" value={state.password} onChange={handleChange} size="large" placeholder="Enter password" style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#e5e7eb" }} /></Form.Item>
            <Form.Item label={<span style={{ color: "#cbd5e1" }}>Confirm Password</span>}><Input.Password name="confirmPassword" value={state.confirmPassword} onChange={handleChange} size="large" placeholder="Confirm password" style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#e5e7eb" }} /></Form.Item>
            <motion.div whileHover={{ scale: 1.03 }}><Button type="primary" block size="large" loading={isProcessing} onClick={handleRegister} style={{ backgroundColor: "#10b981", border: "none" }}>Register</Button></motion.div>
            <p style={{ textAlign: "center", color: "#e5e7eb", marginTop: "15px" }}>Already have an account? <Link to="/auth/login" style={{ color: "#10b981" }}>Login</Link></p>
          </Form>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
