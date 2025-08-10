import React, { useEffect, useState } from "react";
import { car } from "../Pages/Home/Home";
import { useParams } from "react-router-dom";

import { LuFuel } from "react-icons/lu";
import { FaCarSide } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";

import { usefavoriteStore } from "../../store/favoriteStore";
import img3 from "../../../public/nLike.svg";
import img4 from "../../../public/Like.svg";
import { useNavigate } from "react-router-dom";
import Rating from "@mui/material/Rating";
import Box from "@mui/material/Box";
import Vector4 from "../../../public/Image.svg";
import { useForm } from "react-hook-form";
import "./Opencard.css";
import Notification from "../Notification/Notification";
const Opencard = () => {
  const [singcard, setSinglCard] = useState([]);
  const [commentstate, setComm] = useState([]);
  const [commentstateTwo, setCommTwo] = useState([]);
  const [value, setValue] = useState(3);
  const [showAll, setShowAll] = useState(0);
  const { id } = useParams();
  useEffect(() => {
    const updateCard = car?.filter((item) => item?.id == id);
    getcomm();
    setSinglCard(updateCard);
  }, []);
  const { addFavorites, isFavorite, addRemove } = usefavoriteStore();
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const visibleData = car.slice(0, showAll + 4);
  const getcomm = () => {
    const getcom = JSON.parse(localStorage.getItem("comment") || "[]");
    setCommTwo(getcom);
  };
  const commSubmit = (data) => {
    const comm = [
      ...commentstate,
      { username: data.name, comment: data.comment },
    ];
    setComm(comm);
    const comments = localStorage.setItem("comment", JSON.stringify(comm));
    getcomm();
  };
  const togleFavorite = (todo) => {
    isFavorite(todo.id) ? addRemove(todo.id) : addFavorites(todo);
  };

  const handleSubmitt = (id) => {
    navigate(`/card/${id}`);
    location.reload();
  };
  const handleOpenInNewTab = (href) => {
    window.open(`${href}`, "_blank", "noopener,noreferrer");
  };
  return (
    <>
      <div className="container">
        {singcard.map((todo) => (
          <div key={todo.id} className="flex pt-24 flex-col md:flex-row">
            <div className="main">
              <div className="gallery">
                <div className="slides">
                  <input
                    type="radio"
                    name="slider"
                    id="s1"
                    defaultChecked="true"
                  />
                  <input type="radio" name="slider" id="s2" />
                  <input type="radio" name="slider" id="s3" />
                  <img
                    onClick={() => handleOpenInNewTab(todo.img)}
                    src={todo.img}
                    className="slide-img s1"
                    alt="Фото 1"
                  />
                  <img
                    onClick={() => handleOpenInNewTab(todo.img2)}
                    src={todo.img2}
                    className="slide-img s2"
                    alt="Фото 2"
                  />
                  <img
                    onClick={() => handleOpenInNewTab(todo.img3)}
                    src={todo.img3}
                    className="slide-img s3"
                    alt="Фото 3"
                  />
                </div>
                <div className="thumbnails">
                  <label htmlFor="s1">
                    <img src={todo.img} alt="Превью 1" />
                  </label>
                  <label htmlFor="s2">
                    <img src={todo.img2} alt="Превью 2" />
                  </label>
                  <label htmlFor="s3">
                    <img src={todo.img3} alt="Превью 3" />
                  </label>
                </div>
              </div>
            </div>
            <div className="w-full p-5 md:w-[50vw]">
              <div className="bg-white h-full p-6 rounded-lg">
                <div className="opencard-name flex justify-between items-center">
                  <h4>{todo.name}</h4>{" "}
                  <div
                    onClick={(e) => togleFavorite(todo)}
                    className="w-[24px] h-[24px] cursor-pointer"
                  >
                    {isFavorite(todo.id) ? (
                      <img src={img4} alt="like" />
                    ) : (
                      <img src={img3} alt="nolike" />
                    )}
                  </div>
                </div>
                <div>
                  <Box className="flex gap-1.5" sx={{ width: 300 }}>
                    <Rating
                      name="simple-controlled"
                      value={value}
                      onChange={(event, newValue) => {
                        setValue(newValue);
                      }}
                    />
                    <p>440+ Reviewer</p>
                  </Box>
                </div>
                <p className="opencard-description my-2">{todo.description}</p>
                <div className="opencard-info grid grid-cols-2 my-2">
                  <div className="flex gap-2">
                    <p>Type Car:</p>
                    <p> {todo.category}</p>
                  </div>
                  <div className="flex gap-2">
                    <p>Capacity:</p>
                    <p> {todo.people} person</p>
                  </div>
                  <div className="flex gap-2">
                    <p>Steering:</p>
                    <p> {todo.transmission}</p>
                  </div>
                  <div className="flex gap-2">
                    <p>Gasoline:</p>
                    <p> {todo.fuel} L</p>
                  </div>
                </div>
                <div className="flex items-center justify-between my-5">
                  <div>
                    <h4 className="opencard-price">${todo.price}/ day</h4>
                    <span>{todo.discount}%</span>
                  </div>
                  <div>
                    <button
                      onClick={Notification}
                      className="bg-blue-500 cursor-pointer p-2 text-white rounded-sm hover:bg-blue-700"
                    >
                      Rent Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="w-full p-4 rounded-lg shadow-sm bg-white">
          {/* Верхняя часть: Аватар + имя + рейтинг */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-3">
              <img
                className="w-10 h-10 rounded-full object-cover"
                src={Vector4}
                alt="User avatar"
              />
              <span className="font-semibold text-gray-800">Alex Stanton</span>
            </div>
            <div className="text-yellow-500 font-medium text-sm">★ 4.5</div>
          </div>

          {/* Комментарий */}
          <p className="text-gray-700 text-sm pl-13 pb-4">
            We are very happy with the service from the MORENT App. Morent has a
            low price and also a large variety of cars with good and comfortable
            facilities. In addition, the service provided by the officers is
            also very friendly and very polite.
          </p>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-3">
              <img
                className="w-10 h-10 rounded-full object-cover"
                src={Vector4}
                alt="User avatar"
              />
              <span className="font-semibold text-gray-800">Skylar Dias</span>
            </div>
            <div className="text-yellow-500 font-medium text-sm">★ 4.5</div>
          </div>

          {/* Комментарий */}
          <p className="text-gray-700 text-sm pl-13 pb-4">
            We are greatly helped by the services of the MORENT Application.
            Morent has low prices and also a wide variety of cars with good and
            comfortable facilities. In addition, the service provided by the
            officers is also very friendly and very polite.
          </p>
          {commentstateTwo.length == 0
            ? ""
            : commentstateTwo.map((item) => (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <img
                        className="w-10 h-10 rounded-full object-cover"
                        src={Vector4}
                        alt="User avatar"
                      />
                      <span className="font-semibold text-gray-800">
                        {item?.username}
                      </span>
                    </div>
                    <div className="text-yellow-500 font-medium text-sm">
                      ★ 4.5
                    </div>
                  </div>

                  {/* Комментарий */}
                  <p className="text-gray-700 text-sm pl-13 pb-4">
                    {item?.comment}
                  </p>
                </>
              ))}
          <div className="flex flex-col mt-6">
            <label className="mx-2">Comments:</label>
            <input
              className="p-1.5 border-blue-300 border m-2 rounded-md w-[30vw]"
              type="text"
              placeholder="User Name"
              {...register("name", { required: "Username" })}
            />
            <textarea
              className="p-1.5 border-blue-300 border m-2 rounded-md"
              type="text"
              placeholder="comment"
              {...register("comment", { required: "Comment" })}
            ></textarea>
            <button
              className="bg-green-500 p-3 m-2 rounded-md cursor-pointer text-white hover:bg-green-600"
              onClick={handleSubmit(commSubmit)}
            >
              Submit
            </button>
          </div>
        </div>
        <div className="flex flex-wrap justify-center-safe gap-3 mt-4">
          {visibleData.map((todo) => (
            <div key={todo.id} className="card bg-white p-4 rounded-lg h-full">
              <div className="flex justify-between items-center">
                <h4>{todo.name}</h4>{" "}
                <div
                  onClick={(e) => togleFavorite(todo)}
                  className="w-[24px] h-[24px] cursor-pointer"
                >
                  {isFavorite(todo.id) ? (
                    <img src={img4} alt="like" />
                  ) : (
                    <img src={img3} alt="nolike" />
                  )}
                </div>
              </div>
              <p>{todo.category}</p>
              <div>
                <img
                  onClick={() => handleSubmitt(todo.id)}
                  className="h-[200px] object-cover w-3xs cursor-pointer"
                  src={todo.img}
                  alt={todo.name}
                />
              </div>
              <div className="flex gap-5 items-center">
                <p className="flex gap-2 items-center">
                  <LuFuel /> {todo.fuel}L
                </p>
                <p className="flex gap-2 items-center">
                  <FaCarSide /> {todo.transmission}
                </p>
                <p className="flex gap-2 items-center">
                  <FaUserGroup />
                  {todo.people}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4>${todo.price}/ day</h4>
                  <span>{todo.discount}%</span>
                </div>
                <div>
                  <button
                    onClick={() => handleSubmitt(todo.id)}
                    className="bg-blue-500 p-2 cursor-pointer text-white rounded-sm hover:bg-blue-700"
                  >
                    Rent Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {
          <button
            className="bg-blue-500 my-2 cursor-pointer p-2 text-white rounded-sm hover:bg-blue-700"
            onClick={() => setShowAll((showAll) => showAll + 4)}
          >
            View more
          </button>
        }
      </div>
    </>
  );
};

export default Opencard;
