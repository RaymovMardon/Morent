import React from "react";
import { useNavigate } from "react-router-dom";
import { LuFuel } from "react-icons/lu";
import { FaCarSide } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";
import img3 from "../../../public/nLike.svg";
import img4 from "../../../public/Like.svg";

import { usefavoriteStore } from "../../store/favoriteStore";
const Card = ({
  full,
  name,
  category,
  fuel,
  transmission,
  people,
  price,
  discount,
  img,
  id,
}) => {
  const { addFavorites, isFavorite, addRemove } = usefavoriteStore();
  const navigate = useNavigate();
  const togleFavorite = (full) => {
    isFavorite(full.id) ? addRemove(full.id) : addFavorites(full);
  };

  const handleSubmit = (id) => {
    navigate(`/card/${id}`);
  };
  return (
    <>
      <div
        onClick={() => handleSubmit(id)}
        className="card bg-white p-4 rounded-lg h-full"
      >
        <div className="flex justify-between items-center">
          <h4>{name}</h4>{" "}
          <div
            onClick={(e) => togleFavorite(full)}
            className="cursor-pointer w-[24px] h-[24px]"
          >
            {isFavorite(full.id) ? (
              <img src={img4} alt="nolike" />
            ) : (
              <img src={img3} alt="like" />
            )}
          </div>
        </div>
        <p>{category}</p>
        <div className="w-full">
          <img
            onClick={() => handleSubmit(id)}
            className="card-img-car cursor-pointer object-cover w-full sm:w-3xs "
            src={img}
            alt={name}
          />
        </div>
        <div className="flex gap-5 items-center">
          <p className="flex gap-2 items-center">
            <LuFuel /> {fuel}L
          </p>
          <p className="flex gap-2 items-center">
            <FaCarSide /> {transmission}
          </p>
          <p className="flex gap-2 items-center">
            <FaUserGroup />
            {people}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h4>${price}/ day</h4>
            <span>{discount}%</span>
          </div>
          <div>
            <button
              onClick={() => handleSubmit(id)}
              className="bg-blue-500 cursor-pointer p-2 text-white rounded-sm hover:bg-blue-700"
            >
              Rent Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
