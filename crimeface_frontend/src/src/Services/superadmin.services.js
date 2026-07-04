import axios from "axios";

const BASE_URL = "http://localhost:5000/api";


const getAuthConfig = () => {
  const token = localStorage.getItem("token");
  return {
    headers: { Authorization: `Bearer ${token}` },
  };
};


export const getAllAdmins = async () => {
  return await axios.get(`${BASE_URL}/superadmin/all-admins`, getAuthConfig());
};


export const getAdminById = async (id) => {
  return await axios.get(`${BASE_URL}/superadmin/admins/${id}`, getAuthConfig());
};


export const updateAdminById = async (id, updatedData) => {
  return await axios.put(
    `${BASE_URL}/superadmin/update-admins/${id}`,
    updatedData,
    getAuthConfig()
  );
};


export const deleteAdminById = async (id) => {
  return await axios.delete(
    `${BASE_URL}/superadmin/delete-admins/${id}`,
    getAuthConfig()
  );
};


export const deleteAllAdmins = async () => {
  return await axios.delete(
    `${BASE_URL}/superadmin/delete-all-admins`,
    getAuthConfig()
  );
};



export const sendContactMessage = async (data) => {
  return await axios.post(`${BASE_URL}/contacts/send-message`, data);
};


export const getAllMessages = async () => {
  return await axios.get(`${BASE_URL}/contacts/get-all`, getAuthConfig());
};


export const getMessageById = async (id) => {
  return await axios.get(
    `${BASE_URL}/contacts/get-contact/${id}`,
    getAuthConfig()
  );
};


export const deleteMessageById = async (id) => {
  return await axios.delete(
    `${BASE_URL}/contacts/delete-contact/${id}`,
    getAuthConfig()
  );
};


export const deleteAllMessages = async () => {
  return await axios.delete(
    `${BASE_URL}/contacts/delete-all`,
    getAuthConfig()
  );
};


export const getAllActivity = async () => {
  return await axios.get(`${BASE_URL}/activity/all`, getAuthConfig());
};


export const getActivityByAdmin = async (adminId) => {
  return await axios.get(
    `${BASE_URL}/activity/admin/${adminId}`,
    getAuthConfig()
  );
};

export const verifyAdmin = async (id, status) => {
  const config = {
    ...getAuthConfig(),
    withCredentials: true, 
  };

  return await axios.put(
    `${BASE_URL}/superadmin/verify-admin/${id}`,
    { status },
    config
  );
};

export const getAllNotifications = async () => {
  return await axios.get(`${BASE_URL}/superadmin/notifications`, getAuthConfig());
}



export const markNotificationAsRead = async (notificationId) => {
  return await axios.put(
    `${BASE_URL}/superadmin/notifications/${notificationId}/read`, 
    {},
    getAuthConfig()
  );
}

export const deleteNotificationById = async (notificationId) => {
  return await axios.delete(
    `${BASE_URL}/superadmin/notifications/${notificationId}`, 
    getAuthConfig()
  );
}
export const deleteAllNotifications = async () => {
  return await axios.delete(
    `${BASE_URL}/superadmin/notifications`, 
    getAuthConfig()
  );
}