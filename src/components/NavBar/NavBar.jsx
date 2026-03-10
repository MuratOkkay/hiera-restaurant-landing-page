import React from "react";
import Logo from "../../assets/logo.png";
import { FaShoppingCart } from "react-icons/fa";
const NavBar = () => {
  return (
    <>
      <div className="shadow-md bg-(--my-bg) duration-200">
        <div className="container mx-auto p-[0.2rem] sm:p-[0.4rem]">
          <div className="flex justify-between items-center">
            <div>
              <a
                href="#"
                className="flex items-center gap-2 text-2xl sm:text-3xl font-bold"
              >
                <img className="w-20" src={Logo} alt="Logo" />
                Hiera
              </a>
            </div>
            <div className="flex items-center gap-4">
              <ul className="hidden sm:flex gap-4">
                <li>
                  <a
                    className="inline-block py-4 px-4 hover:text-(--my-secondary)"
                    href="#"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    className="inline-block py-4 px-4 hover:text-(--my-secondary)"
                    href="#"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    className="inline-block py-4 px-4 hover:text-(--my-secondary)"
                    href="#"
                  >
                    Contact
                  </a>
                </li>
              </ul>
              <button className="bg-linear-to-r from-(--my-primary)  to-(--my-secondary) has been copied to your clipboard px-4 py-1 rounded-lg cursor-pointer hover:scale-105 duration-300 flex items-center gap-2">
                Order
                <FaShoppingCart className="text-md drop-shadow-sm " />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;
