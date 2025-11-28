import React from "react";
import Hero1 from "../assets/images/Hero1.png";
import Hero2 from "../assets/images/Hero2.png";
import { Link } from "react-router-dom";

function Herosection() {
  return (
    <div className="bg-[#E8DCC4] px-36 h-[574px] py-32 flex justify-between">
      <div className="w-xl ">
        <h1 className="uppercase text-green-900 text-[18px]">
          Autumn/Winter 2025
        </h1>
        <p className="my-16">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor, soluta
          quae similique tenetur exercitationem porro laboriosam earum repellat
          cumque eligendi.
        </p>
        <Link to="/shop">
        <button className="uppercase py-7 px-32 bg-green-900 text-white ">
          Shop now
        </button>
        </Link>
      </div>
      <div className="flex items-center">
        <img src={Hero1} alt="Image of a girl wearing red sweater" className="w-72 h-64"/>
        <img src={Hero2} alt="Image of a girl wearing top" />
      </div>
    </div>
  );
}

export default Herosection;
