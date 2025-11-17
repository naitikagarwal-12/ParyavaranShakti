import logo from "../assets/logo.png";
import Button from "./Button";
import { NavbarMenu } from "./NavbarMenu";
import { HiChevronDoubleUp } from "react-icons/hi2";
import { FiPhone } from "react-icons/fi";
import { BiLogoGmail } from "react-icons/bi";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <div className="shadow-xl bg-[#004D40] p-2 text-white border-2 border-green-800/20 md:rounded-t-3xl mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] items-center justify-center gap-5 px-4">
          {/* logo section */}
          <div className="m-5">
            <a href="/">
              <div className="text-2xl flex justify-center items-center font-bold gap-2 p-2">
                <img src={logo} className="h-22 w-22 m-2 drop-shadow-xl" />
                <p className="fontCurs text-3xl md:text-4xl">
                  Paryavaran
                  <br />
                  Shakti
                </p>
              </div>
            </a>
            <div className="flex items-center justify-center">
              <p className="mt-4 text-green-100 text-md text-center max-w-[300px]">
                "Looks like the End it's just the Beginning , Join Paryavaran
                Shakti on any of these platforms."
              </p>
            </div>
            <div className="flex items-center justify-center">
              <Button
                classname={
                  "font-semibold px-6 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] border-1 bg-gradient-to-r from-blue-400 via-green-200 to-yellow-300 text-xl drop-shadow-xl mt-6 mb-10 text-black"
                }
                task={
                  <a href="/">
                    <div className="flex gap-2 justify-center items-center">
                      <HiChevronDoubleUp className="text-3xl" />
                      <p>Back to Top</p>
                    </div>
                  </a>
                }
              />
            </div>
            <div className="flex justify-center items-center gap-4 text-center">
              <a href="" className="hover:text-yellow-300">
                <FaFacebook className="text-2xl mr-1" />
              </a>
              <a
                href="https://www.instagram.com/paryavaranshakti_iiitkota/"
                className="hover:text-yellow-300"
              >
                <FaInstagram className="text-2xl mr-1" />
              </a>
              <a
                href="https://www.linkedin.com/in/paryavaran-shakti-club-b88ba6269/"
                className="hover:text-yellow-300"
              >
                <FaLinkedinIn className="text-2xl mr-1" />
              </a>
              <a href="" className="hover:text-yellow-300">
                <FaXTwitter className="text-2xl mr-1" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2">
            {/* quick links */}
            <div className="flex md:justify-center">
              <div className="m-5">
                <div className="border-b-2 border-yellow-300">
                  <h1 className="fontCurs text-2xl mb-3">Quick Links</h1>
                </div>
                <div className="flex flex-col mt-7 gap-2">
                  {NavbarMenu.map((data) => (
                    <a
                      href={data.link}
                      className="mx-1 hover:underline hover:text-yellow-200 font-semibold  text-green-100"
                    >
                      {data.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* contact section */}
            <div className="flex md:justify-center">
              <div className="m-5">
                <div className="border-b-2 border-yellow-300">
                  <h1 className="text-2xl mb-3 fontCurs">Contact Info</h1>
                </div>

                <div className="flex flex-col mt-7 gap-2 text-green-100 font-semibold">
                  <a href="" className="hover:text-yellow-200">
                    <div className="flex items-center gap-2">
                      <FiPhone className="text-lg" />
                      <p className="hover:underline">Coming Soon...</p>
                    </div>
                  </a>
                  <a href="" className="hover:text-yellow-200">
                    <div className="flex items-center gap-2">
                      <BiLogoGmail className="text-lg" />
                      <p className="hover:underline">email@gmail.com</p>
                    </div>
                  </a>
                  <a
                    href="https://goo.gl/maps/KfBmHcSVKmzt3hvj7"
                    className="hover:text-yellow-200"
                  >
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-lg" />
                      <p className="hover:underline">Kota, India-325003</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ending */}
        <div className="flex justify-center items-center">
          <div className="flex mt-10 text-center border-t-2 border-yellow-300 w-[95%] justify-center items-center font-semibold">
            <p>@2025 All Rights Reserved. </p>
            <FaHeart className="text-xl m-2 text-red-600 drop-shadow-xl" />
            <p>by Paryavaran Shakti</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
