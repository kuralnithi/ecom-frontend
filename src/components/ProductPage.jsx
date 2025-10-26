import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "../Features/ProductSlice";
import { Link, useNavigate } from "react-router-dom";
import Hoc from "./userlogin/Hoc";
import { userValid } from "../Features/UserSlice";
import { emptyCart } from "../Features/CartSlice";
import EmptyCart from "./error pages/EmptyCart";
import { BACKEND_URL } from "../constants/constants";
import {  useProductMutations } from "../hooks/apiHooks/useProductHooks.js";

function ProductPage() {
  const userLogin = useSelector((state) => state.userStore.isValid);
  const cartItems = useSelector((state) => state.cartStore.value);
  const [searchInp,setSearchInp] = useState('');
const [trigger,setTrigger] = useState('');
  const navigate = useNavigate();

  const userType = useSelector((state) => state.userStore.userTypeState);
  console.log("user type in product page", userType);

  const dispatch = useDispatch();
  const [fetchedProducts, setFetchedProducts] = useState([]);


 const { data: products, mutate: getProductsMutate } = useProductMutations().getProductsMutation



  const handleLogout = () => {
    dispatch(userValid(false));
    dispatch(emptyCart())

    localStorage.removeItem("ecom-token");
    localStorage.removeItem("ecom-oauth");
    navigate("/");
  };

  useEffect(() => {
  getProductsMutate()
  }, []);



  // const fetchProducts = async () => {
  //   const responce = await fetch(`${BACKEND_URL}/api/products`);
  //   const resproducts = await responce.json();
  //   await dispatch(fetchData(resproducts.products));
  // };

  // const products = useSelector((state) => state.productStore.value);  
  // console.log(products,'products in product page');

const handleSearchClick = () =>{

const searchProducts = products?.filter(product => product.name.toLowerCase().startsWith(searchInp.toLocaleLowerCase()));

dispatch(fetchData(searchProducts));
// if(searchProducts.length==0){
//   fetchProducts()
// }
}

  return (
    <div className="">
  
      {userType === "admin" && (
     <div className="admin flex justify-center animate-pulse my-2">     <Link to={`/addupdateproduct`} 
      className="bg-red-600 text-white rounded px-2 py-2  font-bold cursor-pointer hover:bg-red-500 active:bg-red-800"
      >
          
       Go to  Admin controll
        </Link>
        </div>

      )}
<div className="shopping-cartoon flex justify-center">
  <img src="https://img.freepik.com/free-vector/people-run-sale-store-mall-market_107791-15610.jpg?w=826&t=st=1707149654~exp=1707150254~hmac=16c8ed677c91030c50281b1c214731e2c853c99703cde05b444ef09f21f3cf86" alt="" />
</div>
      <div className="productslistdiv grid  place-items-center  md:grid-cols-2 lg:grid-cols-3   py-8 ">     
        
       {(products?.data?.products?.length !== 0 && products !== undefined)? (
        products?.data?.products?.map((product) => {
          return (
            <>
              <div className="group w-52 md:w-78 lg:w-78 md:h-96 lg:h-96 justify-between flex flex-col  items-center rounded-2xl px-2 my-8 py-2 shadow-2xl space-y-2    duration-200 ">

                <div className="pimg h-56 flex flex-col justify-center group-hover:p-3 duration-200">
                  <img src={product.image} />
                </div>
                <div className="bg-gray-200 w-full text-center rounded">{product.name}</div>

                <div>{`₹ ${product.price}`}</div>

                <Link to={`/productview?id=${product.id}`}>
                  <button className="bg-purple-600 text-white font-bold rounded px-2 cursor-pointer hover:bg-purple-500 active:bg-purple-800"> Buy now</button>
                </Link>
              </div>
              
            </>
          );
        })
      ) : (
        <>  
        <EmptyCart/>
        
        </>
      )}
    </div>

  
    </div>

  );
}

export default Hoc(ProductPage);
