import { createContext, React, useContext, useEffect, useState } from "react";
import logo from "../../../public/LogoF.svg";
import { CiHeart } from "react-icons/ci";
import { IoIosNotifications, IoIosSettings } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import vector from "../../../public/vector1.svg";
import Vector2 from "../../../public/Vector2.svg";
import Vector3 from "../../../public/setting-2.svg";
import Vector4 from "../../../public/Image.svg";
import { etagetVal, usefavoriteStore } from "../../store/favoriteStore";
import Home from "../Pages/Home/Home";
import Card from "../Card/Card";
import menu from "../../../public/menu.svg";
const Header = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const { addFavorites, isFavorite, addRemove } = usefavoriteStore();
  const { addTarget, targett } = etagetVal();
  const [count, setCount] = useState(null);
  const [header, setHeder] = useState(false);
  const [massiv, setMassiv] = useState([]);
  let c = localStorage.getItem("favorite");

  useEffect(() => {
    setCount(JSON.parse(c));
  }, [c]);
  useEffect(() => {
    setMassiv(count?.state?.favorites);
  }, [count]);

  const handleChange = (e) => {
    setQuery(e.target.value);
    addTarget(e.target.value);
  };

  useEffect(() => {
    let y = query;
  }, [query]);
  return (
    <>
      <header>
        <div className="container h-[80px] flex gap-3 justify-between items-center">
          <div className="flex items-center gap-6 ">
            <a className="" href="/">
              <img src={logo} alt="logo" />
            </a>

            <div className="relative w-40 min-[450px]:w-80">
              <input
                type="text"
                value={query}
                onChange={handleChange}
                className="w-full px-4 py-2 pl-10 text-gray-700 border border-gray-300 rounded-4xl  focus:ring-blue-500"
                placeholder="Поиск..."
              />
              <button
                type="submit"
                className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div onClick={() => setHeder(!header)} className="header-menu">
            <img src={menu} alt="menu" />
          </div>
          <nav className="header-nav">
            <ul className="flex items-center gap-3">
              <li>
                <div
                  className="favorites cursor-pointer"
                  onClick={() => navigate("/favorites")}
                >
                  <div className="favorites_counter">
                    <span>{massiv?.length}</span>
                  </div>
                  <div className="p-2.5 rounded-full border-1 border-gray-300">
                    <img
                      className="w-[24px] h-[24px]"
                      src={vector}
                      alt="favorit"
                    />
                  </div>
                </div>
              </li>
              <li>
                <div className="p-2.5 cursor-no-drop rounded-full border-1 border-gray-300">
                  <img
                    className="w-[24px] h-[24px]"
                    src={Vector2}
                    alt="notification"
                  />
                </div>
              </li>
              <li>
                <div className="p-2.5 cursor-no-drop rounded-full border-1 border-gray-300">
                  <img
                    className="w-[24px] h-[24px]"
                    src={Vector3}
                    alt="setting"
                  />
                </div>
              </li>
              <li>
                <div className="cursor-no-drop">
                  <img src={Vector4} alt="User" />
                </div>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      {header ? (
        <nav className="header-nav-two md:hidden">
          <ul className="flex items-center flex-col gap-6 py-8 bg-white mx-5">
            <li
              onClick={() => navigate("/favorites")}
              className="flex gap-2 items-center"
            >
              <p>Favorites</p>
              <div
                className="favorites cursor-pointer"
                onClick={() => navigate("/favorites")}
              >
                <div className="favorites_counter">
                  <span>{massiv?.length}</span>
                </div>

                <div className="p-2.5 rounded-full border-1 border-gray-300">
                  <img
                    className="w-[24px] h-[24px]"
                    src={vector}
                    alt="favorit"
                  />
                </div>
              </div>
            </li>
            <li className="flex gap-2 items-center">
              <p>Notifications</p>
              <div className="p-2.5 cursor-no-drop rounded-full border-1 border-gray-300">
                <img
                  className="w-[24px] h-[24px]"
                  src={Vector2}
                  alt="notification"
                />
              </div>
            </li>
            <li className="flex gap-2 items-center">
              <p>Settings</p>
              <div className="p-2.5 cursor-no-drop rounded-full border-1 border-gray-300">
                <img
                  className="w-[24px] h-[24px]"
                  src={Vector3}
                  alt="setting"
                />
              </div>
            </li>
            <li className="flex gap-2 items-center">
              <p>Profile </p>
              <div className="cursor-no-drop">
                <img src={Vector4} alt="User" />
              </div>
            </li>
          </ul>
        </nav>
      ) : (
        ""
      )}
    </>
  );
};

export default Header;
