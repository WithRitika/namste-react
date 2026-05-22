import { useState } from "react";
import ItemList from "./ItemList";

// Controlled Component : This is controlled by RestaurantMenu component
const RestaurantCategory = ({ data, showItems, setShowIndex }) => {

    const handleClick=()=>{
        setShowIndex();
    }
   
  return (
    <div>
      {/* header */}
      <div className="w-6/12 mx-auto bg-gray-50 shadow-lg p-4 m-4">
        <div className="flex justify-between cursor-pointer" onClick={handleClick}>
          <span className="font-bold text-lg">
            {data.title} ({data.items.length})
          </span>
          <span>{showItems ? "⬆️" : "⬇️"}</span>
        </div>
       { showItems && <ItemList items={data.items} />}
      </div>
      {/* body */}
    </div>
  );
};

export default RestaurantCategory;
