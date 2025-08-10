import React from "react";
import img4 from "../../../public/LogoF.svg";
const Footer = () => {
  return (
    <>
      <footer className="mt-[50px]">
        <div className="container">
          <div className="py-6 flex flex-col gap-1.5 min-[900px]:flex-row justify-between ">
            <div className="flex flex-col gap-2">
              <div className="h-32px">
                <img src={img4} alt="logo" />
              </div>
              <p className="w-[280px]">
                Our vision is to provide convenience and help increase your
                sales business.
              </p>
            </div>
            <div className="flex flex-col text-center justify-between px-4 gap-4 w-[100%] min-[450px]:flex-row min-[450px]:text-left min-[900px]:w-[40vw] ">
              <div>
                <h5>About</h5>
                <ul>
                  <li>How it works</li>
                  <li>Featured</li>
                  <li>Partnership</li>
                  <li>Bussiness Relation</li>
                </ul>
              </div>
              <div>
                <h5>Community</h5>
                <ul>
                  <li>Events</li>
                  <li>Blog</li>
                  <li>Podcast</li>
                  <li>Invite a friend</li>
                </ul>
              </div>
              <div>
                <h5>Socials</h5>
                <ul>
                  <li>Discord</li>
                  <li>Instagram</li>
                  <li>Twitter</li>
                  <li>Facebook</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="my-4">
            {" "}
            <hr />
            <div className="py-5 flex gap-4 justify-between flex-col items-center min-[450px]:flex-row">
              <h6>©2025 MORENT. All rights reserved</h6>
              <div className="flex gap-4 flex-col min-[450px]:flex-row">
                <a href="#">Privacy & Policy</a>
                <a href="#">Terms & Condition</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
