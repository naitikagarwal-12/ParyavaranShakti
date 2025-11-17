import { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";

const Faqs = () => {
  const data = [
    {
      id: 1,
      question: "What is Paryavaran Shakti?",
      answer:
        "Paryavaran Shakti is IIIT Kota’s club dedicated to environmental conservation and mental wellness, promoting sustainability, eco-awareness, and mental health through events, workshops, and campus initiatives.",
    },
    {
      id: 2,
      question: "How is Paryavaran Shakti different from Team Green?",
      answer:
        "Unlike Team Green, which focuses solely on environmental issues, Paryavaran Shakti combines eco-conservation efforts with mental wellness activities, creating a balanced approach to personal and planetary health.",
    },
    {
      id: 3,
      question: "What activities does Paryavaran Shakti organize?",
      answer:
        "The club organizes tree planting drives, waste reduction campaigns, and eco-awareness events, along with mindfulness workshops and mental health sessions to promote well-being on campus.",
    },
    {
      id: 4,
      question: "Who can join Paryavaran Shakti?",
      answer:
        "Any student at IIIT Kota interested in sustainability and mental wellness can join. The club encourages all students to actively participate and make a positive impact.",
    },
    {
      id: 5,
      question: "How can I join Paryavaran Shakti?",
      answer:
        "You can join by contacting the club’s coordinators and member's during campus recruitment drives or reaching out through the club's official social media pages for membership details.",
    },
  ];

  const [activeItems, setActiveItems] = useState([]);
  const [allowMultiple, setAllowMultiple] = useState(false);

  const toggleItem = (id) => {
    setActiveItems((prev) => {
      if (prev.includes(id)) {
        return prev.filter((itemId) => itemId !== id);
      } else {
        if (allowMultiple) {
          return [...prev, id];
        } else {
          return [id];
        }
      }
    });
  };

  return (
    <div className="min-h-screen p-4 mt-5 text-white md:p-8">
      <div className="w-full flex justify-center items-center">
        <h1 className="font-bold text-green-900 text-3xl md:text-4xl lg:text-5xl mb-10 md:mb-15">
          Frequently Asked Questions
        </h1>
      </div>
      <div className="flex justify-center items-center">
        <div className="p-2 md:max-w-[80%] lg:max-w-[70%]">
          <div className="flex justify-between items-center mb-5 p-2">
            <div className="flex items-center justify-center">
              <input
                type="checkbox"
                id="multi-expand"
                checked={allowMultiple}
                onChange={() => setAllowMultiple(!allowMultiple)}
                className="w-4 h-4"
              />
              <label
                htmlFor="multi-expand"
                className="ml-2 font-semibold text-sm md:text-[18px] text-black"
              >
                Allow multiple open
              </label>
            </div>
            <button
              className="bg-blue-500 px-3 py-2 hover:bg-blue-700 rounded-md font-medium text-sm md:text-[18px] disabled:opacity-70 disabled:cursor-not-allowed"
              onClick={() => setActiveItems([])}
              disabled={activeItems.length === 0}
            >
              Collapse All
            </button>
          </div>
          <div className="space-y-2">
            {data.map((item) => (
              <div
                key={item.id}
                className={`rounded-lg ${
                  activeItems.includes(item.id)
                    ? "bg-gray-300/30 drop-shadow-xl"
                    : ""
                }`}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className={`w-full flex justify-between items-center font-semibold p-4 ${
                    activeItems.includes(item.id)
                      ? "text-green-600"
                      : "hover:bg-gray-300/30 text-black/80"
                  } cursor-pointer transition-colors duration-300 text-sm md:text-[18px] lg:text-[20px] hover:rounded-lg`}
                >
                  <span>{item.question}</span>
                  <span
                    className={`rounded-full transform transition-transform duration-500 ${
                      activeItems.includes(item.id) ? "rotate-180" : ""
                    }`}
                  >
                    {activeItems.includes(item.id) ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    activeItems.includes(item.id)
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-4 text-black text-sm md:text-[15px] lg:text-[16px]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faqs;
