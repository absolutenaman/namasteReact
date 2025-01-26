import React from "react";

const withPromotedRestrauntLabels=(RestaurantCard)=>{
    return(props)=>{
        return (
            <div>
                <label>Closed</label>
                <RestaurantCard resCard={props}/>
            </div>
        )
    }

};

export default withPromotedRestrauntLabels;