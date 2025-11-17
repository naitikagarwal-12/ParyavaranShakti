import Navbar from "./Navbar";
import Footer from "./Footer.jsx";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <div className="overflow-x-hidden w-full">
        <Footer />
      </div>
    </>
  );
};

export default AppLayout;
