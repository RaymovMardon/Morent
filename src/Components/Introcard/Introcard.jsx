import React from "react";
import Notification from "../Notification/Notification";

const Introcard = ({ title, description, img }) => {
  return (
    <>
      <div className="introcard">
        <div className="bg-introcard bg-blue-500 gap-2 w-full  rounded-lg p-4 flex flex-col justify-between h-full md:w-[45vw] xl:w-[600px] ">
          <div className="w-[50vw] md:w-[20vw]">
            <h2 className="intro">{title}</h2>

            <p className="intro my-4">{description}</p>
            <button
              onClick={Notification}
              className="mt-1 cursor-pointer px-5 py-2 text-white bg-blue-400 rounded-sm hover:bg-blue-700"
            >
              Rental Car
            </button>
          </div>
          <div className="m-auto">
            <img className="mx-auto" src={img} alt={description} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Introcard;
