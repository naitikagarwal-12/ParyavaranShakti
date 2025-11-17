import Button from "./Button";
import { HiOutlineLightBulb } from "react-icons/hi";
import { BsCalendar4Event } from "react-icons/bs";
import { TypeAnimation } from "react-type-animation";
import { FaHeart } from "react-icons/fa";
import Testimonials from "./Testimonials";
import About from "./About";
import person from "../assets/person.png";
import Faqs from "./Faqs";
import Vision from "./Vision";

const Hero = () => {
  return (
    <>
      <section className="p-4 max-h-screen bg-yellow-100 border-2 border-yellow-200/20 drop-shadow-2xl">
        <div className="flex items-center justify-center mt-25">
          <h1 className="lg:text-2xl md:text-xl text-lg fontCurs text-[#004D40] p-2">
            "Empowering youth for a Sustainable Tomorrow"
          </h1>
        </div>

        <div className="lg:flex justify-between items-center md:px-24 py-3">
          <div className="flex flex-col items-center">
            <div className="text-center lg:text-left space-y-3 md:space-y-6">
              <h1 className="fontCurs text-4xl lg:text-5xl font-semibold mt-10">
                Welcome to,
              </h1>
              <div className="flex items-center justify-center gap-1 lg:justify-start">
                <div className="fontCurs text-3xl lg:text-4xl font-semibold">
                  <TypeAnimation
                    sequence={["Paryavaran Shakti", 1000]}
                    wrapper="span"
                    speed={5}
                    repeat={Infinity}
                  />
                </div>
                <FaHeart className="h-8 w-7 text-red-600 drop-shadow-xl" />
              </div>

              <div className="flex items-center gap-5 justify-between md:justify-start mt-10">
                <Button
                  classname={
                    "border-2 bg-transparent border-[#1C364F] hover:text-white hover:bg-[#1C364F] hover:border-transparent text-lg md:text-xl"
                  }
                  task={
                    <a href="/">
                      <div className="flex justify-center items-center gap-2">
                        <HiOutlineLightBulb className="h-7 w-7" />
                        <p>Our Vision</p>
                      </div>
                    </a>
                  }
                />
                <Button
                  classname={
                    "bg-[#1C364F]  border-2 border-transparent hover:border-[#1C364F] hover:bg-transparent text-lg md:text-xl text-white hover:text-black"
                  }
                  task={
                    <a href="/events">
                      <div className="flex justify-center items-center gap-2">
                        <BsCalendar4Event className="h-7 w-6" />
                        <p>Explore Events</p>
                      </div>
                    </a>
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center mt-20 md:mt-10">
            <img src={person} alt="" className="h-50 w-60 md:h-60 md:w-70" />
          </div>
        </div>
      </section>

      <section className="p-5 lg:p-9 md:flex justify-center items-center">
        <div className="border-4 border-green-900 rounded-2xl p-1 w-full md:max-w-[85%] lg:max-w-[55%]">
          <div className=" border-3 border-green-800 rounded-xl">
            <About />
            </div>
        </div>
      </section>

      <section>
        <Vision />
      </section>

      <section>
        <Testimonials />
      </section>

      <section>
        <Faqs />
      </section>
    </>
  );
};

export default Hero;
