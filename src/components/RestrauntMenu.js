import React, { useEffect, useState } from "react";
import { assetServerImageUrl } from "../utils/constants";
import ShimmerUi from "./ShimmerUi";
import { useParams } from "react-router-dom";
import useRestraunt from "../utils/useRestraunt";
import ResCategory from "./ResCategory";

const RestrauntMenu = () => {
  const [showIndex, setShowIndex] = useState(0);
  const { userId } = useParams();
  const resData = useRestraunt(userId);
  if (!resData) {
    return (
      <div>
        <ShimmerUi />
      </div>
    );
  }

  const { name, city, cloudinaryImageId, costForTwoMessage, cuisines } =
    resData[2]?.card?.card?.info;
  const categoryList = resData[4].groupedCard.cardGroupMap.REGULAR.cards.filter(
    (item) =>
      item?.card?.card["@type"] ===
      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
  );
  const { itemCards } =
    resData[4].groupedCard.cardGroupMap.REGULAR.cards[1].card.card;
  return (
    <div className="text-center ">
      <h1 className="font-bold my-6 text-2xl">{name}</h1>
      <center>
        <p className="font-bold text-lg ">{cuisines?.join(", ")}</p>
      </center>
      <div>
        {categoryList.map((item, index) => {
          return (
            <ResCategory
              categoryData={item}
              showCategory={showIndex === index ? true : false}
              setShowIndex={() => {
                if (showIndex === index) {
                  setShowIndex(null);
                  return;
                }
                setShowIndex(index);
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default RestrauntMenu;
