import { useState, useEffect } from "react";
import { useParams } from "react-router";
import resData from "../utils/mockdata";
import resCategoriesData from "../utils/data";
import Shimmer from "./Shimmer";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
  const { resId } = useParams();
  //Custom hook
  const resInfo = useRestaurantMenu(resId);
  const [showItems, setShowItems] = useState(false);
  const [showIndex, setShowIndex] = useState(null);
  const handleClick = () => {
    setShowItems(!showItems);
  };

  if (resInfo === null) return <Shimmer />;
  const { name, cuisines, costForTwoMessage } = resInfo?.data?.card?.info;
  const itemCards = resInfo?.data?.itemCards;
  const categories = resCategoriesData.cards;
  return (
    <div className="text-center">
      <h1 className="font-bold my-6 text-2xl">{name}</h1>
      <p className="font-bold text-lg">
        {cuisines.join(", ")} - {costForTwoMessage}
      </p>
      {/* {categories accordian} */}
      {categories.map((category, index) => (
        <RestaurantCategory key={category.title} data={category} showItems={index === showIndex && true} setShowIndex={()=>setShowIndex(index)}/>
      ))}
    </div>
  );
};

export default RestaurantMenu;
