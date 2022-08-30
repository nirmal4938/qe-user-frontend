import React from "react";
import { Image } from "@themesberg/react-bootstrap";

import Loader from "../assets/loading.png";

// eslint-disable-next-line import/no-anonymous-default-export
export default (props) => {
  const { show } = props;

  return (
    <div
      className={`preloader bg-soft flex-column justify-content-center align-items-center ${
        show ? "" : "show"
      }`}
    >
      <Image
        className="loader-element animate__animated animate__jackInTheBox"
        src={Loader}
        height={70}
      />
    </div>
  );
};
