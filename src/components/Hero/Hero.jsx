import React from "react";
import Bg from "../../assets/Heroİmg/bg.jpg";
import Food1 from "../../assets/Heroİmg/Food1.png";
import Food2 from "../../assets/Heroİmg/Food2.png";
import Food3 from "../../assets/Heroİmg/Food3.png";

const ImageList = [
  {
    id: 1,
    img: Food1,
  },
  {
    id: 2,
    img: Food2,
  },
  {
    id: 3,
    img: Food3,
  },
];

const Hero = () => {
  const [imageİd, setImageId] = React.useState(Food1);
  return (
    <>
      <div
        style={{ backgroundImage: `url(${Bg})`, backgroundSize: "cover" }}
        className="min-h-[550px] sm:min-h-[700px] flex justify-center items-center text-white"
      >
        <div className="container mx-auto pb-8 sm:pb-0">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {/* text content section */}
            <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                Welome to the Hiera
              </h1>
              <p className="text-sm">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Incidunt nostrum sapiente at, quis voluptatibus adipisci
                veritatis dignissimos tenetur ratione magni!
              </p>
              <div>
                <button className="bg-linear-to-r from-(--my-primary)  to-(--my-secondary) has been copied to your clipboard px-4 py-1 rounded-lg cursor-pointer hover:scale-105 duration-300 ">
                  Order Now
                </button>
              </div>
            </div>
            {/* Image Sectiın */}
            <div className="order-1 sm:order-2 min-h-[450px] sm:min-h-[450px] flex justify-center items-center  relative">
              {/* main img section */}
              <div className="flex justify-center items-center h-[300px] sm:h-[450px] overflow-hidden mb-5">
                <img
                  src={imageİd}
                  alt=""
                  className="w-[275px] sm:w-[300px] md:w-[325px] lg:w-[400px] mx-auto spin"
                />
              </div>
              {/* main listsection */}
              <div className="flex lg:flex-col lg:top-1/2 lg:-translate-y-1/2 lg:py-2 justify-center gap-4 absolute bottom-[0px] lg:-right-10 bg-linear-to-r from-(--my-primary)  to-(--my-secondary) has been copied to your clipboard  rounded-full">
                {ImageList.map((item) => (
                  <img
                    key={item.id}
                    src={item.img}
                    className="max-w-[80px] h-[80px] object-contain inline-block hover:scale-105 duration-200"
                    onClick={() => {
                      setImageId(
                        item.id === 1 ? Food1 : item.id === 2 ? Food2 : Food3
                      );
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
