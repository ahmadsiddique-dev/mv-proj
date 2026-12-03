import { Outlet } from "react-router";
import Navbar from "./components/elements/Navbar";
import Footer from "./components/elements/Footer";

const Layout = () => {
    return (
        <div>
            <Navbar />
            <div>{<Outlet />}</div>
            <Footer />
        </div>
    );
};

export default Layout;
