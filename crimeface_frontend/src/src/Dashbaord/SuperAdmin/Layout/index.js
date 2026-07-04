import React from "react";
import SuperAdminNavbar from "../Navbar";
import Sidebar from "../SideBar";

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <SuperAdminNavbar />

        <main className="p-4 overflow-auto">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
