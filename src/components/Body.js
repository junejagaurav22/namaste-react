import RestaurantCard from "./RestaurantCard";
import resDataObj from "../utils/mockData";
import { useState } from "react";

const Body = () => {
  let { restaurants } = resDataObj?.card?.card?.gridElements?.infoWithStyle;
  const [resData, setResData] = useState(restaurants);
  return (
    <div className="body">
        {console.log("Complete Body")}
      <div className="search">Search</div>
      <div className="filter-btn">
        <button
          onMouseOver={() => {
            const filteredLists = restaurants.filter(
              (res) => res.info.avgRating < 4
            );
            setResData(filteredLists);
            console.log("======On Mouse Over ======");
          }}
          onMouseLeave={() => {
            setResData(restaurants);
            console.log("------On Mouse Leave------");
          }}
        >
          Filter Restaurants
        </button>
      </div>
      <div className="res-container">
        {resData.map((res) => (
          <RestaurantCard key={res?.info?.id} resData={res}></RestaurantCard>
        ))}
      </div>
    </div>
  );
};

export default Body;
