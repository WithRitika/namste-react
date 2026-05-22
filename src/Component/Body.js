import { useState, useEffect, useContext } from "react";
import { Link } from "react-router";

import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setfilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isFilterActive, setIsFilterActive] = useState(false);
  const {loggedInUser, setUserName} = useContext(UserContext)
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.61&lng=77.23&page_type=DESKTOP_WEB_LISTIN",
    );
    const json = await data.json();
    const resList =
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;
    // Optional chaining
    setListOfRestaurants(resList);
    setfilteredRestaurants(resList);
  };

  const onlineStatus = useOnlineStatus();

  if (onlineStatus === false)
    return (
      <h1>Looks like you are offline!! please check the internet status</h1>
    );

  // Conditional rendering
  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter flex">
        <div className="m-4 p-4">
          <input
            type="text"
            className="border border-solid border-black"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            className="px-4 py-1 bg-green-100 m-4 rounded-lg"
            onClick={() => {
              let list = [...listOfRestaurants];
              if (searchText !== "") {
                list = list.filter((res) =>
                  res.info.name
                    .toLowerCase()
                    .includes(searchText.toLowerCase()),
                );
                setfilteredRestaurants(list);
              } else {
                setfilteredRestaurants(list);
              }
            }}
          >
            Search
          </button>
        </div>
        <div className="m-4 p-4 flex items-center">
          <button
            className="filter-btn px-2 py-1 bg-gray-100 rounded-lg"
            onClick={() => {
              if (isFilterActive) {
                setfilteredRestaurants(listOfRestaurants);
              } else {
                const filteredRestaurants = listOfRestaurants.filter(
                  (res) => parseFloat(res.info.avgRating) > 4.4,
                );
                setfilteredRestaurants(filteredRestaurants);
              }
              setIsFilterActive(!isFilterActive);
            }}
          >
            {isFilterActive ? "Filtered Restaurants" : "Top Restaurants"}
          </button>
        </div>
        <div className="m-4 p-4 flex items-center">
          <label className="mx-2">UserName : </label>
         <input className="px-2 border border-black" value={loggedInUser} onChange={(e)=>setUserName(e.target.value)}/>
        </div>
      </div>
      <div className="res-container flex flex-wrap">
        {filteredRestaurants.map((restaurant) => (
          <Link
            to={`/restaurant/${restaurant.info.id}`}
            key={restaurant.info.id}
          >
            <RestaurantCard resData={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
