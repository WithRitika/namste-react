import { useState, useEffect } from "react";
import resData from "./mockdata";

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    // Swap this for a real API call later:
    // const data = await fetch(`/api/restaurants/${resId}`).then(r => r.json());
   //  const data = await fetch(MENU_API + resId);
   // const json = await data.json();
   // setResInfo(json.data);
    setResInfo(resData);
  };

  return resInfo;
};

export default useRestaurantMenu;
