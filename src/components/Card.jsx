import { FaQuoteRight } from "react-icons/fa6";
import { FaQuoteLeft } from "react-icons/fa6";

const Card = ({ content, name, designation }) => {
  return (
    <>
      <div className="card flex items-center border-2 border-blue-300/20 shadow-xl rounded-xl md:rounded-2xl px-8 py-9 bg-[#B3E5F3]/70">
        <div>
          <p>
            <FaQuoteLeft className="w-6 h-6 mb-3 text-yellow-600" />
            {content}
            <FaQuoteRight className="w-6 h-6 mt-3 text-yellow-600" />
          </p>
          <div className="flex justify-end mt-6 px-3">
            <div>
              <p className="font-bold">{name}</p>
              <p className="text-black/60 font-semibold">{designation}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
