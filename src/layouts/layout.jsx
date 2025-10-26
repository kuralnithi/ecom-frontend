import React from "react";
import { useSelector } from "react-redux";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { cssProperties } from "../utils/commonCssProperties";

const Layout = ({ children }) => {
  // const { showSidebar } = useSelector((state) => state.commonReducer);
  const  showSidebar  = true


  return (
 

      <div
        style={{
         width: `calc(100% - ${showSidebar} ? ${cssProperties?.drawerWidth}px) : "0px" `,
          height: `calc(100% - ${cssProperties?.headerHight}px)`,
        }}
      >
     
          {children}
      </div>
  );
};

export default Layout;
