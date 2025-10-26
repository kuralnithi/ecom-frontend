import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userValid } from "../../Features/UserSlice";
import { userType } from "../../Features/UserSlice";
import "react-loading-skeleton/dist/skeleton.css";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BACKEND_URL } from "../../constants/constants";
import { useMutation, useQuery } from "@tanstack/react-query";
import { userLogin, userRegister, verifyToken } from "../../api/auth/auth";
import { useGoogleLoginHandler, useUserLogin, useUserRegister, useVerifyToken } from "../../hooks/apiHooks/useAuthHooks";

export default function Login() {
  const navigate = useNavigate();
  const { GoogleLoginButton } = useGoogleLoginHandler("customer");


 const { data: registeredUser, isLoading: isRegisteredUserLoading, mutate: userRegisterMutate } = useUserRegister()
   

 const { data: loggedUser, isLoading: isLoginLoading, mutate: userLoginMutate } = useUserLogin()


const token = localStorage.getItem("ecom-token");

const { mutate: verifyTokenMutate } = useVerifyToken()


useEffect(() => {
  if (token) {
    verifyTokenMutate(token);
  }
}, [token, verifyTokenMutate]);


  //  const {
  //   data: sscSchoolTaluka,
  //   isLoading: issscSchoolTalukaloading,

  // } = useQuery({
  //   queryKey: ['sscSchoolTaluka', candidateid, capcourseid],
  //   queryFn: () => getSscSchoolTaluka(talukasscpayload),
  //   staleTime: cacheTTL,
  //   cacheTime: cacheTTL,
  //   enabled: !!capCandidateAcademicDetails?.sscschooldistrcitid,
  //   onError: () => {

  //   }
  // });






  //FORM states
  const [RegUserName, setRegUserName] = useState("");
  const [RegEmailId, setRegEmailId] = useState("");
  const [RegPassword, setRegPassword] = useState("");

  const [LoginEmailid, setLoginEmailid] = useState("");
  const [LoginPassword, setLoginPassword] = useState("");
  const [userTypeInp, setUserTypeInp] = useState("");
  console.log("userTypeInp", userTypeInp);
  const [regform, setRegForm] = useState(false);
  const [fgtUser, setFgtUser] = useState(false);

  //................

  // const [token, setToken] = useState("");
  const dispatch = useDispatch();
  const userAuth = useSelector((state) => state.userStore.isValid);
  console.log("useState valid? in LoginPage : ", userAuth);
  const userTypeState = useSelector((state) => state.userStore.userTypeState);
  console.log("user type in Login page", userTypeState);

  const [oResponce, setOresponce] = useState("");

  const [regStatus, setRgStatus] = useState("");
  const [loginStatus, setloginStatus] = useState("");
  const [loginserverStatus, setloginserverStatus] = useState("");
  const [resetMessage, setresetMessage] = useState("");
  const [username, setUsername] = useState("");
  const [emailid, setemailid] = useState("");

  console.log("recive token  in FE >", token);

  const handleRegUserInp = (e) => {
    setRegUserName(e.target.value);
  };

  const handleRegEmailInp = (e) => {
    setRegEmailId(e.target.value);
  };

  const handleRegPasswordInp = (e) => {
    setRegPassword(e.target.value);
  };

  const handleLoginEmailInp = (e) => {
    setLoginEmailid(e.target.value);
  };

  const handleLoginPasswordInp = (e) => {
    setLoginPassword(e.target.value);
  };
  const handleUserTypeInp = (e) => {
    setUserTypeInp(e.target.value);
  };
  //REG btn

  const handleRegBtn = async (e) => {
    e.preventDefault();
    if (RegUserName == "" || RegEmailId == "" || RegPassword == "") {
      toast("Please enter the required details");
      setRgStatus("Please enter the required details");
      setTimeout(() => {
        setRgStatus("");
      }, 3000);
      return;
    }

    const requestBody = JSON.stringify({
      username: RegUserName,
      emailid: RegEmailId,
      password: RegPassword,
      usertype: userTypeInp,
    });

    // https://password-reset-ze4r.onrender.com

    try {
      // const regResponce = await fetch(
      //   `${BACKEND_URL}/api/user/register`,
      //   {
      //     method: "post",
      //     headers: {
      //       "content-type": "application/json",
      //     },
      //     body: requestBody,
      //   }
      // );
      const regResDetails = userRegisterMutate(requestBody);
      console.log("REG RES DETAILS>>", regResDetails);

      // const message = regResDetails.message;

      // if (regResDetails) {
      //   setRgStatus(message);
      
      // }
      // console.log("REG STATUS", regStatus);
      // setTimeout(() => {
      //   setRgStatus("");
      // }, 3000);
    } catch (error) {
      console.log("error in reg>>", error);
    }
  };

  const handleLoginBtn = async (e) => {
    e.preventDefault();

    if (LoginEmailid == "" || LoginPassword == "") {
      setloginStatus("Please enter the required details");
      toast("Please enter the required details");
      setTimeout(() => {
        setloginStatus("");
      }, 3000);

      return;
    }

    // const loginRes = await fetch(
    //   `${BACKEND_URL}/api/user/login`,
    //   {
    //     method: "post",
    //     headers: {
    //       "content-type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       emailid: LoginEmailid,
    //       password: LoginPassword,
    //     }),
    //   }
    // );

    const loginRes = userLoginMutate({ emailid: LoginEmailid, password: LoginPassword });

    // console.log("LOG REG>>>", loginRes);
    // // const data = await loginRes.json();
    // localStorage.setItem("ecom-token", data.token);
    // console.log("token setted in local", data.token);
    // setToken(localStorage.getItem("ecom-token"));
    // console.log("token get from local and updated in setToken()", token);
    // setloginserverStatus(data.message);
    // toast(data.message);
    // setTimeout(() => {
    //   setloginserverStatus("");
    // }, 3000);
    // console.log("TOKENNN>>>", data.token);
  };

  const handleChangePassword = async () => {
    try {
      if (LoginEmailid == "") {
        toast("Please enter the E-mail id")
        setloginStatus("Please enter the E-mail id of forgetted password");

        setTimeout(() => {
          setloginStatus("");
        }, 3000);

        return;
      }

      const forgetFetch = await fetch(
        `${BACKEND_URL}/api/resetpassword`,
        {
          method: "post",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            emailid: LoginEmailid,
          }),
        }
      );

      const responce = await forgetFetch.json();

      if (responce) {
        setresetMessage(responce.message);
        toast(responce.message);
        console.log(responce.message);
      }

      if (responce.message == "mail sent successfully to emailid") {
        setLoginEmailid("");
        setLoginPassword("");
        setTimeout(() => {
          navigate("/Preset");
        }, 2000);

        console.log("reset msg>>", resetMessage);
      }

      setTimeout(() => {
        setresetMessage("");
      }, 5000);
    } catch (error) {
      console.log(error);
    }
  };

  // useEffect(() => {
  //   fetchdata();
  // }, [token]);


  // const fetchdata = async () => {
  //   try {
  //     setToken(localStorage.getItem("ecom-token"));
  //     console.log("token get from local and updated in setToken()", token);

  //     const responce = await fetch(
  //       `${BACKEND_URL}/api/getuser/`,
  //       {
  //         method: "get",
  //         headers: {
  //           "content-type": "application/json",
  //   "Authorization": `Bearer ${token}`
  //         },
  //       }
  //     );


  //     // const responce = await fetch(
  //     //   "http://localhost:8000/api/getuser",
  //     //   {
  //     //     method: "get",
  //     //     headers: {
  //     //       "content-type": "application/json",
  //     //       authorization: token,
  //     //     },
  //     //   }
  //     // );
  //     const data = await responce.json();

  //     if (data.username) {
  //       console.log("user found__Log in auth successfull", data);
  //       setUsername(data.username);
  //       setemailid(data.emailid);
  //       dispatch(userValid(true));
  //       dispatch(userType(data.usertype));
  //       setTimeout(() => {
  //         navigate("/productpage");
  //       }, 2000);
  //     }
  //   } catch (error) {
  //     console.log("errorrr>>>>>", error);
  //   }
  // };
  // console.log("user name>>", username);
  // console.log("email id>>", emailid);

  //Oauth...............................................................

  useEffect(() => {
    const oUser = localStorage.getItem("ecom-oauth");
    if (oUser === "true") {
      dispatch(userValid(true));
      navigate("/productpage");
    } else if (oResponce) {
      localStorage.setItem("ecom-oauth", "true");
      dispatch(userValid(true));
      navigate("/productpage");
    } else {
      localStorage.setItem("ecom-oauth", "false");
    }
  }, [oResponce]);

  //login UI functionality.....................................

  const handleSignUpBtn = () => {
    setRegForm(true);
  };
  const handleAlreadyRegBtn = () => {
    setRegForm(false);
  };
  const notify = () => toast("Wow so easy !");

  return (
    <div className=" px-2 ">
      <header>
        {" "}
        <div className="login-heading flex justify-center pt-12 text-xl lg:text-6xl md:lg:text-6xl text-purple-500 font-bold ">
          <span> Welcome to K-Mart</span>
        </div>
      </header>

      <div className="  justify-center login-main-div space-y-2 lg:flex md:flex md:space-x-48  md:pt-4 ">
        <div className=" py-6">
          <img
            className="rounded-full shadow-2xl"
            src="https://img.freepik.com/free-vector/shopaholic-with-text-view-cartoon-people-characters-putting-colourful-boxes-into-car_1284-26784.jpg?w=740&t=st=1707051956~exp=1707052556~hmac=7c9a90685241965e1d44f0f57382c813c5731051a4348c9d8fcc17a6afb72816"
            alt=""
          />
        </div>
        <div className="form  flex flex-col items-center py-12 shadow-2xl  px-2 rounded-full  ">
          <div className="form-heading font-bold  py-2 ">
            {regform ? (
              <h1 className="font-bold font-sans">SIGN UP</h1>
            ) : fgtUser ? (
              <h1> CHANGE PASSWORD </h1>
            ) : (
              <h1>Log in to K-Mart</h1>
            )}
          </div>
          <div hidden={!regform} className="reg-form ">
            <div className="  flex flex-col items-center space-y-4">
              <input
                className="border p-2 my-1  w-full rounded-md placeholder-gray-500 placeholder-opacity-50 focus:outline-none focus:ring focus:border-blue-300 "
                type="text"
                value={RegUserName}
                onChange={handleRegUserInp}
                placeholder="Enter usename"
                maxLength={10}
              />

              <input
                className="border p-2 my-1  w-full rounded-md placeholder-gray-500 placeholder-opacity-50 focus:outline-none focus:ring focus:border-blue-300"
                type="text"
                value={RegEmailId}
                onChange={handleRegEmailInp}
                placeholder="Enter EmailId"
                maxLength={30}
              />
              <input
                className="border p-2 my-1  w-full rounded-md placeholder-gray-500 placeholder-opacity-50 focus:outline-none focus:ring focus:border-blue-300"
                type="password"
                value={RegPassword}
                onChange={handleRegPasswordInp}
                placeholder="Enter Password"
                maxLength={20}
              />
              <div className="radio flex space-x-2 font-semibold">
                <label htmlFor="customer">customer</label>
                <input
                  id="customer"
                  name="usertype"
                  type="radio"
                  value="customer"
                  onChange={handleUserTypeInp}
                />

                <label htmlFor="admin">admin</label>

                <input
                  id="admin"
                  name="usertype"
                  type="radio"
                  value="admin"
                  onChange={handleUserTypeInp}
                />
              </div>
              {userType}
            </div>
            <hr />
            <div className="regbtn flex flex-col my-2">
              {" "}
              <button
                className="text-white bg-purple-700 hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-300 font-medium rounded-full text-sm px-5 py-2.5 text-center mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900 "
                onClick={handleRegBtn}
              >
                register
              </button>
            </div>
            <div className="alreadyreg flex justify-center my-2  text-purple-500 font-bold">
              <button className="" onClick={handleAlreadyRegBtn}>
                Already registered ?
              </button>
            </div>
            {/* {<p>{regStatus}</p>} */}
          </div>

          <div hidden={regform} className="login-form">
            <div className=" flex flex-col items-center space-y-4 ">
              <input
                type="text"
                className="border p-2 my-1  w-full rounded-md placeholder-gray-500 placeholder-opacity-50 focus:outline-none focus:ring focus:border-blue-300 "
                value={LoginEmailid}
                onChange={handleLoginEmailInp}
                placeholder="Enter EmailId"
                maxLength={30}
                required
              />
              <input
                hidden={fgtUser}
                type="password"
                className="border p-2 my-1  w-full rounded-md placeholder-gray-500 placeholder-opacity-50 focus:outline-none focus:ring focus:border-blue-300 "
                value={LoginPassword}
                onChange={handleLoginPasswordInp}
                placeholder="Enter Password"
                maxLength={20}
                required
              />
              <div className="">
                <div className="loginbtn flex justify-center">
                  {" "}
                  <button
                    hidden={fgtUser}
                    onClick={handleLoginBtn}
                    className="text-white bg-purple-700 hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-300 font-medium rounded-full text-sm px-5 py-2.5 text-center mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
                  >
                    Login
                  </button>
                </div>
                <button
                  className="text-purple-500 font-bold mx-2"
                  hidden={fgtUser}
                  onClick={handleSignUpBtn}
                >
                  Sign Up ?
                </button>
                <a
                  className=" text-purple-500 font-bold cursor-pointer"
                  hidden={fgtUser}
                  onClick={() => setFgtUser(true)}
                >
                  {" "}
                  Forget password ?{" "}
                </a>
                <button
                  className="text-white bg-purple-700 hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-300 font-medium rounded-full text-sm px-5 py-2.5 text-center mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
                  hidden={!fgtUser}
                  onClick={handleChangePassword}
                >
                  {" "}
                  change password{" "}
                </button>
                <a
                  className="text-purple-500 font-bold mx-2 cursor-pointer"
                  hidden={!fgtUser}
                  onClick={() => setFgtUser(false)}
                >
                  {" "}
                  Log-in?{" "}
                </a>
              </div>
              <div className="gLogin bg-gray-200 ">
            <GoogleLoginButton/>
              </div>
              {/* {<p>{loginStatus}</p>} */}
              {/* {<p>{loginserverStatus}</p>} */}
            </div>
            {/* {resetMessage ? <div>{resetMessage}</div> : null} */}
          </div>
        </div>
      </div>

      <div>
        <ToastContainer />
      </div>

    </div>
  );
}
