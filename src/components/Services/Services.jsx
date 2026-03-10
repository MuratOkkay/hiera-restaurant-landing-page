import React from "react";
import { MdDescription } from "react-icons/md";
import Img1 from "../../assets/Heroİmg/Food2.png";

const ServicesData = [
  {
    id: 1,
    img: Img1,
    name: "Sushi",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit.Voluptatibus illo in beatae tempore debitis.",
  },
  {
    id: 2,
    img: Img1,
    name: "Chicken Kari",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit.Voluptatibus illo in beatae tempore debitis.",
  },
  {
    id: 3,
    img: Img1,
    name: "Cold Cofee",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit.Voluptatibus illo in beatae tempore debitis.",
  },
];

const Services = () => {
  return (
    <>
      <div className="text-white py-10">
        <div className="container mx-auto">
          {/* Header Section */}
          <div className="text-center mb-25 max-w-[400px] mx-auto">
            <p className="text-sm bg-clip-text text-transparent bg-linear-to-r from-(--my-primary)  to-(--my-secondary) has been copied to your clipboard">
              Our Services
            </p>
            <h1 className="text-3xl font-bold">Services</h1>
            <p className="text-xs text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Voluptatibus illo in beatae tempore debitis facilis perspiciatis
              fuga, temporibus fugiat blanditiis.
            </p>
          </div>
          {/* Card Section */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
              {ServicesData.map(({ id, img, name, description }) => {
                return (
                  <div
                    key={id}
                    className="max-w-[300px]  rounded-2xl bg-(--my-primary) hover:bg-(--my-secondary)/60  shadow-xl duration-300"
                  >
                    <div className="h-[100px]">
                      <img
                        className="max-w-[200px] mx-auto block transform -translate-y-20 group-hover:scale-105 rotate-6 duration-300 "
                        src={img}
                        alt=""
                      />
                    </div>
                    <div className="p-4 text-center">
                      <h1 className="text-xl font-bold">{name}</h1>
                      <p className="text-gray-400 text-sm line-clamp-2">
                        {description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
