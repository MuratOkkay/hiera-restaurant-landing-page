import React from "react";
import Slider from "react-slick";

const TestimonialsData = [
  {
    id: 1,
    name: "Victor",
    text: " Lorem ipsum dolor sit amet consectetur adipisicing elit.  Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.  Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Satya Nadella",
    text: " Lorem ipsum dolor sit amet consectetur adipisicing elit.  Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.  Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Virat Kohli",
    text: " Lorem ipsum dolor sit amet consectetur adipisicing elit.  Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.  Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "https://picsum.photos/103/103",
  },
  {
    id: 4,
    name: "Sachin Tendulkar",
    text: " Lorem ipsum dolor sit amet consectetur adipisicing elit.  Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.  Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "https://picsum.photos/104/104",
  },
];

const Testimonials = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Varsayılan: 3 kart
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024, // 1024px ve altı
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768, // 768px ve altı (tablet)
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 480, // 480px ve altı (mobil)
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <div className="py-10 mt-10 text-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p
            data-aos="fade-up"
            className="text-sm"
            style={{ color: "var(--my-primary)" }}
          >
            What our customers are saying
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Testimonials
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio
            debitis quisquam maxime?
          </p>
        </div>

        {/* testimonial cards */}
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TestimonialsData.map((data) => (
              <div key={data.id} className="my-6">
                <div
                  className="flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl relative text-white"
                  style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }} // veya rgba(var(--my-primary-rgb), 0.1)
                >
                  <div className="mb-4 flex justify-center">
                    <img
                      src={data.img}
                      alt={data.name}
                      className="rounded-full w-20 h-20"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <div className="space-y-3 text-center">
                      <p className="text-xs">{data.text}</p>
                      <h1 className="text-xl font-bold">{data.name}</h1>
                    </div>
                  </div>
                  <p className="text-9xl font-serif absolute top-0 right-0 leading-none">
                    ,,
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
