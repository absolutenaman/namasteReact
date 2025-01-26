import React from "react";
import RestrauntMenuItemList from "./RestrauntMenuItemList";
import { useSelector } from "react-redux";

const Cart = () => {
    const cartItems=useSelector(state=>state.cart.items)
    return (
        <div >
            <center>
        <h1 className="text-2xl">Cart</h1>
            </center>
            {cartItems.map((item) => {
              return <RestrauntMenuItemList item={item} />;
            })}
        </div>
    )
};

export default Cart;
