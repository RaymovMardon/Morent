import React from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Notification = () => {
  toast.success("Coming soon", { position: "top-right" });

  <ToastContainer />;
  return (
    <>
      <div>
        <ToastContainer />
      </div>
    </>
  );
};

export default Notification;
