import { useState } from "react";
import img1 from "../assets/gallery/img1.png";
import img2 from "../assets/gallery/img2.png";
import img3 from "../assets/gallery/img3.png";
import img4 from "../assets/gallery/img4.png";
import { IoClose } from "react-icons/io5";

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    { src: img1, category: "Event1" },
    { src: img2, category: "Event2" },
    { src: img3, category: "Event3" },
    { src: img4, category: "Event4" },
    { src: img1, category: "Event1" },
    { src: img2, category: "Event2" },
    { src: img3, category: "Event3" },
    { src: img4, category: "Event4" },
  ];

  const filters = ["All", "Event1", "Event2", "Event3"];

  return (
    <div className="flex justify-center">
      <div className="mt-30 md:mt-32">
        <div className="flex justify-center items-center">
          <h1 className="font-bold text-green-900 text-3xl md:text-4xl lg:text-5xl mb-5 md:mb-10">
            Gallery
          </h1>
        </div>
        {/* filters section */}
        <div className="flex justify-center items-center gap-5 md:gap-10 mb-10">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-3 py-1 ${
                item === filter ? "bg-green-900 text-white ring-2 outline-none ring-green-800/80" : "bg-green-900/30"
              } rounded-lg font-semibold text-md md:text-lg lg:text-xl cursor-pointer`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* images section */}
        <div className="flex flex-wrap justify-center gap-6">
          {images
            .filter((img) => filter === img.category || filter === "All")
            .map((img, idx) => (
              <img
                key={idx}
                src={img.src}
                alt={img.category}
                className="w-72 h-72 object-cover rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
                onClick={() => setSelectedImg(img.src)}
              />
            ))}
        </div>

        {/* modal section */}
        {selectedImg && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="px-6 py-3 bg-blue-100/95 rounded-2xl">
              <div className="text-right py-2">
                <button className="text-3xl p-1 bg-green-800/90 text-white rounded-full hover:bg-green-900 focus:ring-2 focus:outline-none focus:ring-green-700/50"
                onClick= {() => {setSelectedImg(null)}}>
                  <IoClose />
                </button>
              </div>
              <img
                src={selectedImg}
                alt="Selected"
                className="h-100 w-auto rounded-xl shadow-2xl mt-2 mb-3"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
