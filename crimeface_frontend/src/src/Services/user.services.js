import axios from "axios";


const BASE_URL = "http://localhost:5000/api";

export const loginUser = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/admin/login`, {
        email  : data.email,
        password : data.password
    }, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res.data;
  } catch (error) {
    
    throw error;
  }
};


export const registerUser = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/admin/register`, {
        fullName : data.fullName,
        email : data.email,
        password : data.password,
        confirmPassword : data.confirmPassword
    }, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res.data;
  } catch (error) {
    console.error("Register error:", error.response?.data || error.message);
    throw error;
  }
};


export const trackUserActivity = async (token) => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Activity tracking error:", error.response?.data || error.message);
    throw error;
  }
};

export const sendMessage = async(data)=>{
    try {
        const res = await axios.post(`${BASE_URL}/contacts/send-message`,{
            fullName : data.fullName,
            email : data.email,
            organization : data.organization,
            message : data.message
        })

        return res.data
    } catch (error) {
        throw error
    }
}

export const getAdminById = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/admin/${id}`);
    return res.data;
  } catch (error) {
    console.error("Get Admin Error:", error.response?.data || error.message);
    throw error;
  }
};


export const updateAdminName = async (id, fullName) => {
  try {
    const res = await axios.put(
      `${BASE_URL}/admin/${id}`,
      { fullName },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return res.data;
  } catch (error) {
    console.error("Update Admin Error:", error.response?.data || error.message);
    throw error;
  }
};