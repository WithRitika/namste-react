import { useState, useContext} from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () => {
const [isLogin, setIsLogin] = useState(false);
const onlineStatus = useOnlineStatus();
const {loggedInUser} = useContext(UserContext);
// Subscribing to a store using a Selector
const cartItems = useSelector((store)=>store.cart.items);
console.log(cartItems);
  return (
    <div className="flex justify-between shadow-lg">
      <div className="logo-container">
        <img
          className="w-36"
          src={LOGO_URL}
        />
      </div>
      {/* nav items */}
      <div className="flex items-center">
        <ul className="flex p-4 m-4">
          <li className="px-4">Online Status : {onlineStatus ? "🟢" : "🔴"}</li>
          <li className="px-4"><Link to="/">Home</Link></li>
          <li className="px-4"><Link to="/about"> About Us</Link></li>
          <li className="px-4"><Link to="/contact">Contact Us</Link></li>
           <li className="px-4"><Link to="/grocery">Grocery</Link></li>
           <li className="px-4 font-bold"><Link to="/cart">🛒({cartItems.length})</Link></li>         
          <button className="login-btn" onClick={()=>{
            isLogin ? setIsLogin(false) : setIsLogin(true)
          }}>{isLogin ? "Logout" : "Login"}</button>
          
          <li className="px-4 font-bold">{loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;