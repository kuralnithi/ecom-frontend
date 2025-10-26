import React, { Suspense, lazy } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "../Features/Store";
import { Route, Routes, useNavigate } from "react-router-dom";
// import ProductPage from './ProductPage';
// import Cart from './Cart';
// import ProductView from './ProductView';
// import Admin from './Admin';
// import Login from './userlogin/Login';
// import ResetPasswordpage from './userlogin/ResetPasswordpage';
import { userValid } from "../Features/UserSlice";
import Pagenotfound from "./error pages/Pagenotfound";
import Loading from "./loaddingpage/Loading";
import '../App.css';
export default function App() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ProductPage = lazy(() => import("../Pages/ProductPage"));
  const ProductManagemenetPage = lazy(() => import("../Pages/ProductManagementPage"));
  const ProductView = lazy(() => import("../Pages/ProductView"));
  const Cart = lazy(() => import("../Pages/Cart"));
  const AddupdateProduct = lazy(() => import("../Pages/AddupdateProductPage"));
  const Login = lazy(() => import("../Pages/Login"));
  const ResetPasswordpage = lazy(() => import("./userlogin/ResetPasswordpage"));


  const routes = (
    <Routes>
      <Route path="/productpage" Component={ ProductPage} />
      <Route path="/productmanagementpage" Component={ ProductManagemenetPage} />
      <Route path="/productview" Component={ProductView} />
      <Route path="/cart" Component={Cart} />
      <Route path="/addupdateproduct" Component={AddupdateProduct} />
      <Route path="/" Component={Login} />
      <Route path="/Preset" Component={ResetPasswordpage} />
      <Route path="*" element={<Pagenotfound/>} />
      <Route path="/loading" element={<Loading/>} />
    </Routes>
  );

  return (
    <div className="">
           <Suspense fallback={<Loading/>}> {routes} </Suspense>
    </div>
  );
}
