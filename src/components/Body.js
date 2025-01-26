import React, { useState, useEffect, useContext } from "react";
import RestaurantCard from "./RestrauntCard";
import { apiUrl } from "../utils/constants";
import ShimmerUi from "./ShimmerUi";
import { Link } from "react-router-dom";
import OpenRestrauntLabelCards from "../hoc/withPromotedRestrauntLabels";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Body = () => {
  const [resArray, setResArray] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [originalArray, setOriginalArray] = useState([]);
  const UpdatedResCard = OpenRestrauntLabelCards(RestaurantCard);
  const { loggedInUser, setLoggedInUser } = useContext(UserContext);

  
  useEffect(() => {
    fetchResData();
  }, []);
  const fetchResData = async () => {
    let response;
    await fetch(apiUrl)
      .then(async (res) => {
        response = await res.json();
        response =
          response?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
            ?.restaurants;
        setResArray(response);
        setOriginalArray(response);
      })
      .catch(() => {});
  };

  if (resArray?.length === 0) {
    return <ShimmerUi />;
  }
  return (
    <div className="bodyWrapper p-3">
      <div className="flex p-4">
        <input
          className="border-1"
          placeholder="Search"
          onChange={(event) => {
            setSearchText(event.target.value);
          }}
          onKeyDown={() => {
            setResArray(
              originalArray.filter((item) =>
                (item?.info?.name)
                  .toLowerCase()
                  .includes(searchText.toLowerCase())
              )
            );
          }}
        ></input>
        <button
          className="text-black bg-green-100 font-medium rounded-lg text-sm px-1 py-1 text-center ml-6 cursor-pointer"
          onClick={() => {
            setResArray(
              originalArray.filter((item) =>
                (item?.info?.name)
                  .toLowerCase()
                  .includes(searchText.toLowerCase())
              )
            );
          }}
        >
          Submit
        </button>
        <button
          className="text-black bg-green-100 font-medium rounded-lg text-sm px-1 py-1 text-center ml-6 cursor-pointer"
          onClick={() => {
            setResArray(
              originalArray.filter((item) => item?.info?.avgRating > 4.5)
            );
          }}
        >
          Top Rated Restaurant
        </button>
        <input
          class="text-black border-black border-1 font-medium rounded-lg text-sm px-1 py-1 text-center ml-6 "
          placeholder="Enter User Name"
          onChange={(event) => {
            setLoggedInUser(event.target.value);
          }}
        ></input>
      </div>
      <div className="flex gap-10 flex-wrap">
        {resArray.map((item) => {
          return (
            <Link to={`/restraunt/${item?.info?.id}`} key={item?.info?.id}>
              {!item?.info?.isOpen ? (
                UpdatedResCard(item?.info)
              ) : (
                <RestaurantCard resCard={item?.info} key={item?.info?.id} />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Body;
