import Card from "./Card";
import TestimonialsData from "./TestimonialsData";

const Testimonials = () => {
  return (
    <div className="overflow-x-hidden">
      <div className="mt-5 flex justify-center items-center">
        <h1 className="font-bold text-green-900 text-3xl md:text-4xl lg:text-5xl mb-2">
          Testimonials
        </h1>
      </div>
      <div className="card-container flex items-center justify-center mt-7 md:mt-15">
        <div className="cardBox flex gap-10 px-10 min-w-screen mb-10">
          {TestimonialsData.map((data) => (
            <Card
              content={data.content}
              name={data.name}
              designation={data.designation}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
