import React from "react";
import BannerImg from "../../assets/Heroİmg/Food1.png";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";
const Banner = () => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0 text-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 items-center">
          {/* img section */}
          <div data-aos="zoom-in">
            <img
              className=" max-w-[200px] h-[200px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover"
              src={BannerImg}
              alt=""
            />
          </div>
          {/* text details section */}
          <div className="flex flex-col justify-center gap-6 sm:pt-0">
            <h1 data-aos="fade-up" className="text-3xl sm:text-4xl font-bold">
              Lorem ipsum Dolor
            </h1>
            <p
              data-aos="fade-up"
              className="text-sm text-gray-500 tracking-wide leading-5"
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam totam
              exercitationem dolores cum, vel voluptas asperiores, reiciendis
              aut dolorem hic perferendis fugiat libero eveniet odit optio
              obcaecati commodi magni eaque doloribus iste. Illum quis fugit
              odio eligendi repellat eum, excepturi doloremque minus, aliquam
              nobis voluptates et, dolores quia iste labore!
            </p>
            <div className="flex gap-4">
              <div data-aos="fade-up" className="flex items-center gap-4">
                <GrSecure className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-(--my-primary)" />
              </div>
              <div data-aos="fade-up" className="flex items-center gap-4">
                <IoFastFood className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-(--my-primary)" />
              </div>
              <div data-aos="fade-up" className="flex items-center gap-4">
                <GiFoodTruck className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-(--my-primary)" />
              </div>
            </div>
            <div>
              <button className="bg-linear-to-r from-(--my-primary)  to-(--my-secondary) has been copied to your clipboard px-4 py-1 rounded-lg cursor-pointer hover:scale-105 duration-300 ">
                Order Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
