import React, { useContext, useEffect, useState } from "react";
import Header from "../../Header/Header";
import img1 from "./img/img1.png";
import img2 from "./img/img2.png";
import img3 from "../../../../public/nLike.svg";
import img4 from "../../../../public/img/img1.png";
import Introcard from "../../Introcard/Introcard";
import Card from "../../Card/Card";
import { FaToggleOff } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { etagetVal, usefavoriteStore } from "../../../store/favoriteStore";
import Footer from "../../Footer/Footer";

export const car = [
  {
    id: 1,
    name: "Koenigsegg",
    category: "sport",
    fuel: "90",
    description:
      "Koenigsegg Automotive AB is a Swedish manufacturer of high-performance hypercars, founded in 1994 by Christian von Koenigsegg. The company is known for pushing the boundaries of automotive engineering, combining extreme speed, advanced aerodynamics, and cutting-edge technology with a strong focus on innovation and sustainability.",
    transmission: "manual",
    people: "2",
    price: "99",
    discount: "",
    img: "https://i.pinimg.com/736x/38/a3/f5/38a3f5f39eebde190841e2bd455a343e.jpg",
    img2: "https://iv.kommersant.ru/Issues.photo/AUTO_News/2017/03/03/KMO_152985_00724_1_t218_171954.jpg",
    img3: "https://i.imgur.com/SnJsaZbg.jpg",
  },
  {
    id: 2,
    name: "Bugatti Chiron",
    category: "sport",
    fuel: "100",
    description:
      "The Bugatti Chiron represents the pinnacle of internal combustion engine performance and luxury. It combines brutal speed with refined elegance, standing as a monument to mechanical engineering before Bugatti shifts toward hybrid and electric models in the future.",
    transmission: "automatic",
    people: "2",
    price: "300",
    discount: "5",
    img: "https://img.goodfon.com/original/6000x4000/d/76/bugatti-chiron-giperkar-chiornyi-art-fon-vid-sboku.jpg",
    img2: "https://i.ytimg.com/vi/_vsMQulZ5Bw/maxresdefault.jpg",
    img3: "https://i.infocar.ua/img/news-/139825/ins/1606232430330_.jpg",
  },
  {
    id: 3,
    name: "Ferrari SF90",
    category: "sport",
    description:
      "The Ferrari SF90 Stradale is Ferrari’s first plug-in hybrid supercar, combining a twin-turbo V8 engine with three electric motors. It produces a total of 1,000 horsepower, allowing it to accelerate from 0 to 100 km/h in just 2.5 seconds. The top speed is around 340 km/h, and it can drive up to 25 km on electric power alone. Its design features sharp lines, advanced aerodynamics, and active aero elements for high-speed stability. Inside, the cockpit is driver-focused with a fully digital display and premium racing-inspired materials.",
    fuel: "80",
    transmission: "dual-clutch",
    people: "2",
    price: "450",
    discount: "0",
    img: "https://www.amalgamcollection.com/cdn/shop/products/FerrariSF90Stradale1.8Scale-Custom-RightSide_4000x2677_crop_center.jpg?v=1612891619",
    img2: "https://i.ytimg.com/vi/daP4z0BS11c/maxresdefault.jpg",
    img3: "https://myday.uz/userfiles/1818/images/ferrari-sf90-xx-05.jpg",
  },
  {
    id: 4,
    name: "Lamborghini Aventador",
    category: "sport",
    fuel: "85",
    description:
      "The Lamborghini Aventador is a flagship V12 supercar known for its aggressive design and extreme performance. It is powered by a 6.5-liter naturally aspirated V12 engine, producing up to 780 horsepower in the final versions. The Aventador can accelerate from 0 to 100 km/h in just 2.8 seconds, with a top speed of over 350 km/h. Its sharp, angular styling and scissor doors make it instantly recognizable and iconic. The interior combines high-tech digital displays with luxurious materials and a race-inspired layout.",
    transmission: "manual",
    people: "2",
    price: "600",
    discount: "10",
    img: "https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/masterpieces/aventador_coupe/s/aventador_coupe_s_01_m.jpg",
    img2: "https://i.ytimg.com/vi/qDRXvXF9OK4/maxresdefault.jpg",
    img3: "https://carexpert.ru/img/int1200/lambavi17svj-01.jpg",
  },
  {
    id: 5,

    name: "Porsche 911 Turbo",
    category: "sport",
    fuel: "90",
    description:
      "The Porsche 911 Turbo is a high-performance version of the iconic 911 sports car, blending everyday usability with supercar speed. It features a 3.8-liter twin-turbo flat-six engine, producing up to 640 horsepower in the Turbo S variant. The car accelerates from 0 to 100 km/h in just 2.6 seconds, with a top speed of around 330 km/h. Its design remains true to the classic 911 shape, enhanced with wider fenders, active aerodynamics, and large air intakes. Inside, the 911 Turbo offers a refined, tech-filled cabin with top-quality materials and advanced driver-assistance systems.",
    transmission: "manual",
    people: "2",
    price: "200",
    discount: "3",
    img: "https://www.westcoastexoticcars.com/imagetag/1362/6/l/Used-2022-Porsche-911-Turbo-S-1668574939.jpg",
    img2: "https://i.ytimg.com/vi/hn-GVjLPrT8/maxresdefault.jpg",
    img3: "https://images.drive.ru/i/0/5e5e2cd6ec05c4933e0000ad",
  },
  {
    id: 6,

    name: "Aston Martin V12 Vantage",
    category: "sport",
    fuel: "95",
    description:
      "The Aston Martin V12 Vantage is a powerful and compact sports car that combines a muscular V12 engine with a lightweight chassis. It features a 5.2-liter twin-turbo V12, producing up to 700 horsepower, delivering thrilling performance and a distinctive exhaust note. The car accelerates from 0 to 100 km/h in about 3.5 seconds, with a top speed of around 320 km/h. Its aggressive design includes a wide grille, sculpted hood vents, and aerodynamic enhancements for better cooling and downforce. Inside, the V12 Vantage offers a blend of luxury and sportiness, with premium materials and a driver-focused layout.",
    transmission: "manual",
    people: "2",
    price: "180",
    discount: "5",
    img: "https://carkhabri.com/Gallery/aston-martin/aston-martin-v12-vantage/exterior/large/47.jpg",
    img2: "https://i.ytimg.com/vi/LDpMh0BHGME/maxresdefault.jpg",
    img3: "http://pmgmoto.pl/wp-content/uploads/2017/03/3643139_86271705_original.jpg",
  },
  {
    id: 7,
    name: "McLaren 720S",
    category: "sport",
    fuel: "90",
    description:
      "The McLaren 720S is a lightweight, high-performance supercar known for its sleek design and cutting-edge aerodynamics. It is powered by a 4.0-liter twin-turbo V8 engine producing 720 horsepower, enabling 0 to 100 km/h acceleration in just 2.9 seconds. The top speed is around 341 km/h, making it one of the fastest cars in its class. Its distinctive dihedral doors and teardrop-shaped cabin contribute to both style and aerodynamic efficiency. Inside, the 720S features a minimalist, driver-focused cockpit with advanced digital displays and high-quality materials.",
    transmission: "automatic",
    people: "2",
    price: "300",
    discount: "7",
    img: "https://www.mclarenscottsdale.com/imagetag/363/3/l/Used-2018-MCLAREN-720S-Performance-1727566394.jpg",
    img2: "https://i.ytimg.com/vi/RHKByn1LEKE/maxresdefault.jpg",
    img3: "https://carexpert.ru/img/int1200/mclaren72i17r-03.jpg",
  },
  {
    id: 8,
    name: "Nissan GT-R",
    category: "sport",
    fuel: "100",
    description:
      "The Nissan GT-R, often nicknamed Godzilla, is a high-performance sports car known for its speed, technology, and everyday usability. It features a 3.8-liter twin-turbo V6 engine, producing up to 565 horsepower (or more in special editions). The GT-R accelerates from 0 to 100 km/h in about 2.9 seconds, thanks to its advanced all-wheel-drive system and dual-clutch transmission. Its bold, aggressive design includes sharp lines, a wide stance, and signature quad taillights. Inside, the GT-R offers a blend of performance-focused features and modern comfort, including a multifunction display and premium materials.",
    transmission: "automatic",
    people: "2",
    price: "115",
    discount: "0",
    img: "https://i.pinimg.com/736x/fd/d4/c9/fdd4c9159dbb16833729977e9fb1a638.jpg",
    img2: "https://i.ytimg.com/vi/2KNOO1-l234/maxresdefault.jpg",
    img3: "https://all-auto.org/wp-content/uploads/2020/01/Nissan-GT-R-3-5.jpg",
  },
  {
    id: 9,
    name: "Chevrolet Corvette ZR1",
    category: "sport",
    fuel: "85",
    description:
      "The Chevrolet Corvette ZR1 is the most powerful and track-focused version of the iconic American sports car. It is equipped with a 6.2-liter supercharged V8 engine producing an impressive 755 horsepower and 715 lb-ft of torque. The ZR1 can accelerate from 0 to 100 km/h in just 2.9 seconds, with a top speed of over 340 km/h. Its aggressive styling features a large front splitter, carbon-fiber wing, and enhanced cooling systems for high-performance driving. Inside, the ZR1 offers a driver-oriented cockpit with sporty materials, advanced infotainment, and optional competition seats.",
    transmission: "manual",
    people: "2",
    price: "120",
    discount: "3",
    img: "https://www.westcoastexoticcars.com/imagetag/978/8/l/Used-2019-Chevrolet-Corvette-ZR1-w-3ZR-ZTK-1638924237.jpg",
    img2: "https://i.ytimg.com/vi/FjpybIUm438/maxresdefault.jpg",
    img3: "https://autoreview.ru/img/article/images/1770/177069/L3QaVghqBQ.jpg",
  },
  {
    id: 10,
    name: "Pagani Huayra",
    category: "sport",
    fuel: "95",
    description:
      "The Pagani Huayra is an ultra-exclusive Italian hypercar known for its artistic design and incredible performance. It is powered by a 6.0-liter twin-turbocharged V12 engine developed by AMG, producing up to 730–791 horsepower depending on the version. The Huayra accelerates from 0 to 100 km/h in about 3.0 seconds, with a top speed of over 370 km/h. Its body is made almost entirely of carbon fiber and features active aerodynamic flaps for optimal handling. Inside, the cabin is a blend of luxury and craftsmanship, with exposed mechanical components, premium leather, and bespoke detailing.",
    transmission: "automatic",
    people: "2",
    price: "260",
    discount: "0",
    img: "https://w0.peakpx.com/wallpaper/1014/840/HD-wallpaper-pagani-huayra-side-car.jpg",
    img2: "https://i.ytimg.com/vi/9ut9UdxH_tM/maxresdefault.jpg",

    img3: "https://carexpert.ru/img/int1200/paghui12.jpg",
  },
];

const Home = () => {
  const { addTarget, targett } = etagetVal();
  const [filtercar, setFiltercar] = useState([]);
  const [st, setSt] = useState("");

  useEffect(() => {
    let t = car.filter((item) => item.name.toLowerCase().includes(targett));
    setFiltercar(t);
  }, [targett]);

  const introinfo = [
    {
      id: 1,
      title: "The Best Platform for Car Rental",
      description:
        "Ease of doing a car rental safely and reliably. Of course at a low price.",
      img: img1,
    },
    {
      id: 2,
      title: "Easy way to rent a car at a low price",
      description:
        "Providing cheap car rental services and safe and comfortable facilities.",
      img: img2,
    },
  ];

  return (
    <>
      <div className="pt-27 pb-12">
        <div className="container  flex flex-col md:flex-row justify-center gap-6">
          {introinfo.map((todo) => (
            <Introcard
              key={todo.id}
              title={todo.title}
              description={todo.description}
              img={todo.img}
            />
          ))}
        </div>
      </div>

      <div className="filtercar-wrp container flex flex-col flex-wrap sm:flex-row lg: gap-4">
        {filtercar.length == Number(0) ? (
          <>
            <div className="notFound">
              <div>
                <img src={img4} alt="not-found" />
              </div>
            </div>
          </>
        ) : (
          filtercar.map((todo) => (
            <Card
              key={todo.id}
              full={todo}
              name={todo.name}
              category={todo.category}
              fuel={todo.fuel}
              transmission={todo.transmission}
              people={todo?.people}
              price={todo?.price}
              discount={todo?.discount ? todo?.discount : "."}
              img={todo?.img}
              id={todo?.id}
            />
          ))
        )}
      </div>
    </>
  );
};

export default Home;
