import React, { useState } from "react";
import RestrauntMenuItemList from "./RestrauntMenuItemList";
const ResCategory = ({ categoryData,showCategory,setShowIndex }) => {
  return (
    <div className="">
      {/* header */}
      <div
        className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4 rounded-xl"
      >
        <div className="flex justify-between">
          <span className="font-bold text-xm">
            {categoryData?.card?.card?.title} (
            {categoryData?.card?.card?.itemCards.length})
          </span>
          <span className="hover:cursor-pointer" onClick={() => {
         setShowIndex();
        }}>
            {showCategory ? <>↑</> : <>↓</>}
          </span>
        </div>
        {/* body */}
        <div className="duration-300 ease-in">
          {showCategory &&
            categoryData?.card?.card?.itemCards.map((item) => {
              return <RestrauntMenuItemList item={item} />;
            })}
        </div>
      </div>
    </div>
  );
};
export default ResCategory;
