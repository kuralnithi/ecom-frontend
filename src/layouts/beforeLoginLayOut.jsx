import React from "react";
import Header from "./Header";
import Footer from "./Footer";


const BeforeLoginLayout = ({ children, onSearch }) => {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      {children}
    </div>
  );
};

export default BeforeLoginLayout;
