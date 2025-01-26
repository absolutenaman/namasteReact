import React, { useContext } from "react";
import {assetServerImageUrl} from '../utils/constants';
import UserContext from "../utils/UserContext";

const RestaurantCard = ({resCard}) => {
    const { name, cloudinaryImageId, cuisines, avgRating, sla } =
      resCard;
    return (
      <div className="w-50 transition delay-50 duration-100 ease-in-out hover:-translate-y-1 hover:scale-80">
        <img className="w-100 h-50" src={`${assetServerImageUrl}${cloudinaryImageId}`} alt="ice Cream Sundae" />
        <div id="title">{name}</div>
        <div className="flex w-3 h-3 items-center">
          <img src="https://cdn.pixabay.com/photo/2014/04/02/10/17/star-303363_1280.png"></img>
          <div className="text-nowrap">
            {avgRating} • {sla?.slaString} 
          </div>
        </div>
        <div className="flex">
          <div>{cuisines.join(', ')}</div>
        </div>
      </div>
    );
  };

  export default RestaurantCard;