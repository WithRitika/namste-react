import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/UserContext";

const RestaurantCard = (props) => {
  const {loggedInUser} = useContext(UserContext);
  const { name, cloudinaryImageId, avgRating, cuisines, costForTwo, sla } =
    props.resData.info;
  return (
    <div className="res-card m-4 p-4 w-62.5 bg-gray-100 rounded-lg hover:bg-gray-200 min-h-80">
      <img
        alt="res-logo"
        className="res-logo rounded-lg"
        src={CDN_URL + cloudinaryImageId}
      />
      <h3 className="font-bold py-4 text-lg">{name}</h3>
      <h4>{cuisines}</h4>
      <h4>{costForTwo}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{sla.deliveryTime} minutes</h4>
      <h4>User - {loggedInUser}</h4>
    </div>
  );
};

export default RestaurantCard;
