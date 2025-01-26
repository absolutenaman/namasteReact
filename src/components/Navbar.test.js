import { fireEvent, render } from "@testing-library/react";
import NavBar from "./Navbar";
import UserContext from "../utils/UserContext";
import appStore from "../utils/redux-toolkit/appStore";
import { Provider } from "react-redux";
import * as useCheckOnlineStatus from "../utils/useCheckOnlineStatus";

jest.mock("react-router-dom");
it("should load Navbar and check if it has login button", () => {
  const container = render(
    <Provider store={appStore}>
      <UserContext.Provider
        value={{ loggedInUser: true, setLoggedInUser: jest.fn() }}
      >
        <NavBar />
      </UserContext.Provider>
    </Provider>
  );
  expect(container.getByRole("button").innerHTML).toBe("Login");
});
it("should load Navbar and check if it has logout button after user clikcs on it button", () => {
  const container = render(
    <Provider store={appStore}>
      <UserContext.Provider
        value={{ loggedInUser: true, setLoggedInUser: jest.fn() }}
      >
        <NavBar />
      </UserContext.Provider>
    </Provider>
  );
  expect(container.getByRole("button").innerHTML).toBe("Login");
  fireEvent.click(container.getByRole("button"));
  expect(container.getByRole("button").innerHTML).toBe("Logout");
});
it.only("should show the user as offline", () => {
    jest.spyOn(useCheckOnlineStatus, 'useCheckOnlineStatus').mockReturnValue(()=>false);
  const container = render(
    <Provider store={appStore}>
      <UserContext.Provider
        value={{ loggedInUser: true, setLoggedInUser: jest.fn() }}
      >
        <NavBar />
      </UserContext.Provider>
    </Provider>
  );
  expect(container.getByText("Offline")).toBeInTheDocument();
});
