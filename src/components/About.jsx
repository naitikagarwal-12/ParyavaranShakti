import logo from "../assets/iiitKota.png";
import Button from "./Button";

const About = () => {
  return (
    <>
      <div className="flex justify-center items-center">
        <h1 className="mt-10 mb-10 md:mb-15 font-bold text-green-900 text-3xl md:text-4xl lg:text-5xl">
          About Us
        </h1>
      </div>

      <div className="flex justify-center items-center">
        <div className="text-green-800 mb-10">
          <div>
            <div className="flex items-center justify-center mb-5">
              <Button
                task={"Who we are ?"}
                classname={
                  "bg-[#1C364F]/90 border border-black/20 text-md md:text-lg text-white shadow-xl fontCurs"
                }
              />
            </div>
            <div className="flex justify-center items-center p-3 md:p-4 lg:p-5">
              <div className="md:p-5 border-2 rounded-xl w-full bg-yellow-100/80 drop-shadow-xl">
                <div className="flex items-center justify-center md:mb-5">
                  <div className="p-7 md:p-1 max-w-[380px]">
                    <img src={logo} alt="" className="" />
                  </div>
                </div>
                <div className="flex justify-center items-center">
                  <p className="px-2 py-3 text-center font-medium text-sm md:text-md text-black">
                    IIIT Kota’s club dedicated to the environment and mental
                    wellness. Named from the Hindi word “paryavaran,” meaning
                    environment, and “shakti,” meaning power, our name reflects
                    the strength and resources nature provides to sustain all
                    life.{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-center">
              <Button
                task={"Focus Area"}
                classname={
                  "bg-[#1C364F]/90 border border-black/20 text-md md:text-lg text-white shadow-xl fontCurs"
                }
              />
            </div>
            <div className="flex justify-center items-center p-3 md:p-4 lg:p-5">
              <div className="space-y-5 md:flex md:gap-8">
                <div className="rounded-xl bg-green-900 text-green-100 p-5 w-full border border-green-200/30 shadow-2xl">
                  <div className="flex items-center justify-center">
                    <div className="border-b-2 border-yellow-300 min-w-[90%] max-w-[95%]">
                      <h1 className="font-bold text-md md:text-lg mb-2 text-center">
                        Environmental <br />
                        Sustainiblity
                      </h1>
                    </div>
                  </div>
                  <p className="text-center mt-5 text-sm md:text-md font-medium">
                    Through initiatives like tree plantations, waste reduction
                    drives, and eco-awareness campaigns, we inspire students to
                    adopt greener choices and protect our planet.
                  </p>
                </div>
                <div className="rounded-xl bg-green-600/20 text-green-900 p-5 w-full border border-green-900/30 shadow-2xl">
                  <div className="flex items-center justify-center">
                    <div className="border-b-2 border-yellow-300 min-w-[90%] max-w-[95%]">
                      <h1 className="font-bold text-md md:text-lg mb-2 text-center">
                        Mental <br />
                        Wellbeing
                      </h1>
                    </div>
                  </div>

                  <p className="text-center mt-5 text-sm md:text-md font-medium">
                    We focus on mindfulness workshops, self-care sessions, and
                    positive community building to promote balance, resilience,
                    and compassion within ourselves.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
