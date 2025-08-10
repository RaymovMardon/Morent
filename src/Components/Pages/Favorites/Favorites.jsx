import { React, useState, useEffect } from "react";
import { usefavoriteStore } from "../../../store/favoriteStore";

import { useNavigate } from "react-router-dom";
import { LuFuel } from "react-icons/lu";
import { FaCarSide } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";
import img3 from "../../../../public/Like.svg";
import img4 from "../../../../public/img/img1.png";
import Header from "../../Header/Header";
import Footer from "../../Footer/Footer";

const Favorites = () => {
  const { favorites, addRemove } = usefavoriteStore();

  const navigate = useNavigate();
  const handleSubmit = (id) => {
    navigate(`/card/${id}`);
  };

  return (
    <>
      <div className="container  flex flex-wrap justify-between gap-4">
        {favorites.length == Number(0) ? (
          <>
            <div className="pt-28 notFound">
              <div>
                <img src={img4} alt="not-found" />
              </div>
            </div>
          </>
        ) : (
          favorites.map((todo) => (
            <div
              onClick={() => handleSubmit(id)}
              className="card mt-24 bg-white p-4 rounded-lg h-full"
            >
              <div className="flex justify-between items-center">
                <h4>{todo.name}</h4>{" "}
                <div
                  onClick={(e) => addRemove(todo.id)}
                  className="w-[24px] h-[24px]"
                >
                  <img src={img3} alt="like" />
                </div>
              </div>
              <p>{todo?.category}</p>
              <div>
                <img
                  className="h-[200px] object-cover w-3xs"
                  src={todo?.img}
                  alt={todo?.name}
                />
              </div>
              <div className="flex gap-5 items-center">
                <p className="flex gap-2 items-center">
                  <LuFuel /> {todo?.fuel}L
                </p>
                <p className="flex gap-2 items-center">
                  <FaCarSide /> {todo?.transmission}
                </p>
                <p className="flex gap-2 items-center">
                  <FaUserGroup />
                  {todo?.people}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4>${todo?.price}/ day</h4>
                  <span>{todo?.discount}%</span>
                </div>
                <div>
                  <button
                    onClick={(e) => console.log(id)}
                    className="bg-blue-500 p-2 text-white rounded-sm hover:bg-blue-700"
                  >
                    Rent Now
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Favorites;
