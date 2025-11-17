import { useState } from "react";
import logo from "../assets/logo.png";
import { NavbarMenu } from "./NavbarMenu";
import { FiMenu } from "react-icons/fi";
import ResponsiveMenu from "./ResponsiveMenu";

const Navbar = () => {
  const [open, setOpen] = useState("false");
  return (
    <div className="fixed w-full  z-50 text-green-100 drop-shadow-xl">
      <nav className="shadow-xl bg-[#004D40]/90 px-4 border-2 md:border-2 text-white border-green-900/20">
        <div className="container flex items-center md:gap-10 justify-between">
          {/* logo section*/}
          <a href="/">
            <div className="text-2xl  flex items-center gap-1 p-1">
              <img src={logo} className="h-16 w-16 m-2 drop-shadow-xl" />
              <p className="fontCurs">
                Paryavaran
                <br />
                Shakti
              </p>
            </div>
          </a>

          {/* menu section */}
          <div className="hidden md:block">
            <ul className="flex items-center text-lg lg:text-xl gap-4 lg:gap-10">
              {NavbarMenu.map((menu) => {
                return (
                  <li
                    key={menu.id}
                    className="px-2 py-1 hover:bg-yellow-100 hover:text-green-900 rounded-xl"
                  >
                    <a href={menu.link}>{menu.title}</a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/*mobile menu section*/}
          <div
            className="md:hidden flex items-center justify-center hover:bg-yellow-100 hover:text-green-900 hover:rounded-xl p-1"
            onClick={() => setOpen(!open)}
          >
            <FiMenu className="w-7 h-7" />
          </div>
        </div>
      </nav>

      <ResponsiveMenu open={!open} />
    </div>
  );
};

export default Navbar;
