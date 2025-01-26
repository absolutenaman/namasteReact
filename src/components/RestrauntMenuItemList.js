import React from "react";
import { assetServerImageUrl } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../utils/redux-toolkit/cartSlice";

const RestrauntMenuItemList = ({ item }) => {
  const dispatch=useDispatch();
  
  return (
    <div className="p-2 m-2 border-gray-200 border-b-2 text-left flex justify-between">
      <div className="w-9/12">
        <div className="py-2">
          <span>{item?.card?.info?.name} </span>
          <span>₹{item?.card?.info?.price / 100}</span>
      </div>
        <span className="text-xs">{item?.card?.info?.description}</span>
      </div>
      <div className="w-3/12 ml-2">
      <div className="absolute flex align-bottom">
        <button className="bg-black text-white  shadow-gray-100 text-xs" onClick={()=>dispatch(addItem(item))}>Add +</button>
        </div>
      <img
          src={assetServerImageUrl + item?.card?.info?.imageId}
          className="w-full"
        />
      </div>
      </div>
   
  );
};

export default RestrauntMenuItemList;
