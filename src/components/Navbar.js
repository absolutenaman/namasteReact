import React, { useContext, useState } from "react";
import { logoImage } from "../utils/constants";
import { Link } from "react-router-dom";
import useCheckOnlineStatus from "../utils/useCheckOnlineStatus";
import UserContext from "../utils/UserContext";
import {useSelector} from 'react-redux'

const NavBar = () => {
  console.log(useCheckOnlineStatus());
  
  const [authentication, setAuthentication] = useState("Login");
  const isOnline = useCheckOnlineStatus();
  const {loggedInUser}=useContext(UserContext);
  const cartStore= useSelector((state) => state.cart)
  
  return (
    <div className="flex justify-between items-center mt-5">
      <div className="w-30 ml-5">
        <img className="logo" src={logoImage} />
      </div>
      <div className>
        <ul className="flex  mx-5 text-xs">
          <li className="mx-5">{isOnline ? <div>Online 🟢</div> : <div>Offline 🔴</div>}</li>
          <li className="mx-5">
            <Link to={""}>Home</Link>
          </li>
          <li className="mx-5">
            <Link to={"about"}>About Us</Link>
          </li>
          <li className="mx-5">
            <Link to={"contact"} name="naman" phone="7310282893">
              Contact Us
            </Link>
          </li>
          <li className="mx-5">
            <Link to={"cart"} >
            Cart-({cartStore.items.length})
            </Link>
            </li>
          <li className="mx-5">{loggedInUser}</li>
          <button
            className="authCta"
            onClick={() => {
              authentication === "Login"
                ? setAuthentication("Logout")
                : setAuthentication("Login");
            }}
          >
            {authentication}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
