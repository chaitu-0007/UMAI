import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import Header from "../Header";
import { BrowserRouter } from "react-router";
import UserContext from "../../utils/UserContext";
import "@testing-library/jest-dom";


it("should render header with a login button", () => {
    render(
        <UserContext.Provider value={{ loggedInUser: "Chaitanya" }}>
            <BrowserRouter>
                <Provider store={appStore}>
                    <Header />
                </Provider>
            </BrowserRouter>
        </UserContext.Provider>
    );

    const loginButton = screen.getByRole("button", {
        name: "login"
    });

    expect(loginButton).toBeInTheDocument();
});


it("should render header with cartitems section", () => {
    render(
        <UserContext.Provider value={{ loggedInUser: "Chaitanya" }}>
            <BrowserRouter>
                <Provider store={appStore}>
                    <Header />
                </Provider>
            </BrowserRouter>
        </UserContext.Provider>
    );

    // Checking whether ShoppingCart icon renders
    const cartIcon = screen.getByRole("img", {
        name: "Shopping cart"
    });

    expect(cartIcon).toBeInTheDocument();

    // Checking whether cart items count renders
    const cartItems = screen.getByText(/\(\d+\)items/);

    expect(cartItems).toBeInTheDocument();
});


it("should  login to logout button on click ", () => {
    render(
        <UserContext.Provider value={{ loggedInUser: "Chaitanya" }}>
            <BrowserRouter>
                <Provider store={appStore}>
                    <Header />
                </Provider>
            </BrowserRouter>
        </UserContext.Provider>
    );

    const loginButton = screen.getByRole("button", {
        name: "login"
    });

    fireEvent.click(loginButton);

    const logoutButton = screen.getByRole("button",{
        name: "logout"
    });

    expect(logoutButton).toBeInTheDocument();
});
