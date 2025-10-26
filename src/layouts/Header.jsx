// src/components/Layout/Header.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userValid } from "../Features/UserSlice";
import { cssProperties } from "../utils/commonCssProperties";
import { useCartMutations } from "../hooks/apiHooks/useCartHooks"; // <-- Import your hook

const Header = ({ onSearch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { getCartMutation } = useCartMutations();
  const { data } = getCartMutation;
  const cartItems = data?.items || [];

  const userLogin = useSelector((state) => state.userStore.isValid);
  const userType = useSelector((state) => state.userStore.userTypeState);

  const [searchInp, setSearchInp] = useState("");

  const handleLogout = () => {
    dispatch(userValid(false));
    localStorage.removeItem("ecom-token");
    localStorage.removeItem("ecom-oauth");
    navigate("/");
  };

  const handleSearchClick = () => {
    onSearch(searchInp);
  };

  return (
    <div
      className="sticky top-0 flex items-center px-4"
      style={{
        width: `calc(100% - ${cssProperties?.drawerWidth}px)`,
        marginLeft: `${cssProperties?.drawerWidth}px`,
        height: `${cssProperties?.headerHight}px`,
        backgroundColor: `${cssProperties?.backgroundcolor?.white}`,
        zIndex: 1,
      }}
    >
      {/* Centered Search Bar */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1/2">
        <input
          type="text"
          value={searchInp}
          onChange={(e) => setSearchInp(e.target.value)}
          placeholder="Search products"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      {/* Right: Profile & Cart */}
      <div className="ml-auto flex items-center gap-4">
        {/* Profile Icon */}
        <div className="cursor-pointer p-2 rounded-full hover:bg-gray-200">
          <img
            className="w-8 h-8 rounded-full"
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="profile"
          />
        </div>

        {/* Cart Icon and badge */}
        <Link to="/cart" className="cursor-pointer p-2 rounded-full hover:bg-gray-200 relative">
          <img
            className="w-8 h-8"
            src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
            alt="cart"
          />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
            {cartItems.length}
          </span>
        </Link>
      </div>
    </div>
  );
};

export default Header;
