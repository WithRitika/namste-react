import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";
const ItemList = ({ items }) => {
  const dispatch = useDispatch();
  const handleAddItem=(item)=>{
    // Dispatch an action
      dispatch(addItem(item));
  };
  return (
    <div>
      {items.map((item) => (
        <div
          key={item.id}
          className="p-2 m-2 border-b-2 border-gray-200 text-left flex"
        >
          <div className="w-10/12">
            <div className="py-2 flex flex-col">
              <span className="font-bold">{item.name}</span>
              <span className="font-bold">₹{item.price}</span>
              <span className="text-xs">★{item.rating}</span>
            </div>
            <p className="text-l">{item.description}</p>
          </div>
          <div className="w-3/12 p-4" >
             <div className="absolute">
            <button className="p-2 bg-black text-white shadow-lg mx-16 rounded-xl" onClick={()=>handleAddItem(item)}>Add +</button>
             </div>
            <img src={item.image}/>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
