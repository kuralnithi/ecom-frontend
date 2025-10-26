import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FiHome,
  FiUsers,
  FiBox,
  FiShoppingBag,
  FiUser,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

const Sidebar = () => {
  const navigate = useNavigate();
  const userType = useSelector((state) => state.userStore.userTypeState); // 👈 Get user type from Redux

  const adminMenu = [
    { title: "Dashboard", icon: <FiHome className="w-5 h-5" />, path: "/admin/dashboard" },
    { title: "Product Management", icon: <FiBox className="w-5 h-5" />, path: "/admin/products" },
    { title: "User Management", icon: <FiUsers className="w-5 h-5" />, path: "/admin/users" },
  ];

  const userMenu = [
    { title: "My Orders", icon: <FiShoppingBag className="w-5 h-5" />, path: "/user/orders" },
    { title: "Profile", icon: <FiUser className="w-5 h-5" />, path: "/user/profile" },
    { title: "Settings", icon: <FiSettings className="w-5 h-5" />, path: "/user/settings" },
  ];

  const bottomMenu = [
    { title: "Logout", icon: <FiLogOut className="w-5 h-5" />, path: "/logout" },
  ];

  // Choose menu based on userType
  const selectedMenu = userType === "admin" ? adminMenu : userMenu;

  return (
    <div
      style={{
        position: "fixed",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "97px",
        height: "100vh",
        left: 0,
        backgroundColor: "#ffffff",
        borderRight: "1px solid #e5e7eb",
        justifyContent: "space-between",
        padding: "16px 0",
        zIndex: 1,
      }}
    >
      <div className="w-full flex flex-col items-center">
        <div className="flex items-center justify-center h-16 border-b border-gray-200 w-full">
          <div
            className="cursor-pointer hover:bg-red-300 rounded-full p-2"
            onClick={() => window.location.reload()}
          >
            <img
              className="w-8 md:w-10 lg:w-10 rounded-full"
              src="https://play-lh.googleusercontent.com/_NYDMvdkuy3sPtWeBN7O7FbQ__0q0kmt52fwTMNgRHVFKjtY2eFp-LF0MBKGJ0SpQJY"
              alt="logo"
            />
          </div>
        </div>

        <ul className="mt-3 w-full">
          {selectedMenu.map((item) => (
            <li
              key={item.title}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-1 py-3 cursor-pointer text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
            >
              {item.icon}
              <span className="text-[10px] font-medium">{item.title.split(" ")[0]}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-gray-200 w-full py-3 flex flex-col items-center">
        {bottomMenu.map((item) => (
          <div
            key={item.title}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 py-2 cursor-pointer text-gray-600 hover:text-red-500 hover:bg-red-50 transition-all w-full"
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
