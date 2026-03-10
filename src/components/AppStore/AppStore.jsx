import React from "react";
import AppImg from "../../assets/AppStoreİmg/app.png";
import GoogleImg from "../../assets/AppStoreİmg/google.png";
import Gif from "../../assets/AppStoreİmg/gif.gif";
const AppStore = () => {
  return (
    <>
      <div className="text-white bg-(--my-primary)/40">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4  ">
            <div className="space-y-6 max-w-xl mx-auto">
              <h1 className="text-2xl text-center sm:text-left sm:text-4xl font-semibold">
                Hiera is Available on for Android and IOS
              </h1>
              <div className="flex flex-wrap justify-center sm:justify-start items-center">
                <a href="#">
                  <img
                    className="max-w-[150px] sm:w-[120px] md:max-w-[200px]"
                    src={GoogleImg}
                    alt="playstore"
                  />
                </a>
                <a href="#">
                  <img
                    className="max-w-[150px] sm:w-[120px] md:max-w-[200px]"
                    src={AppImg}
                    alt="appstore"
                  />
                </a>
              </div>
            </div>
            <div>
              <img className="max-w-[300px] mx-auto" src={Gif} alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AppStore;
