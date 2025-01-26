import React, { lazy, Suspense, useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import Body from "./src/components/Body";
import RestrauntCard from "./src/components/RestrauntCard";
import "./style.css";
import NavBar from "./src/components/Navbar";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Error from "./src/components/Error";
import RestrauntMenu from "./src/components/RestrauntMenu";
import UserContext from "./src/utils/UserContext";
import { Provider } from "react-redux";
import appStore from "./src/utils/redux-toolkit/appStore";
import Cart from "./src/components/Cart";

const AppWrapper = () => {
  const [restaurantsArr, setRestaurantsArr] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState("Default User");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING"
        );
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const json = await response.json();
        setRestaurantsArr(json);
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchData();
  }, []);

  return (
    <Provider store={appStore}>
      <UserContext.Provider value={{ loggedInUser, setLoggedInUser }}>
        <NavBar />
        <Outlet />
      </UserContext.Provider>
    </Provider>
  );
};
const LazyLoadedAboutUs = lazy(() => import("./src/components/AboutUs"));
const LazyLoadedContactUs = lazy(() => import("./src/components/ContactUs"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppWrapper />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "about",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <LazyLoadedAboutUs />
          </Suspense>
        ),
      },
      {
        path: "contact",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <LazyLoadedContactUs />
          </Suspense>
        ),
      },
      {
        path: "restraunt/:userId",
        element: <RestrauntMenu />,
      },
      {
        path: "cart",
        element: <Cart/>,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);
