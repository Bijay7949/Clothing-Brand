import React from "react";
import ArrivalImage1 from "../assets/images/collection2.jpg";
import { HiShoppingBag } from "react-icons/hi2";
import { GoHeart } from "react-icons/go";

function ArrivalCard() {
  const arrivalData = [
    {
      imageURL: ArrivalImage1,
      type: "Outwear",
      name: "Shirt",
      price: "Rs 2000",
      tags: "Featured",
    },
    {
      imageURL: ArrivalImage1,
      type: "Outwear",
      name: "Long coat",
      price: "Rs 2000",
      tags: "Featured",
    },
    {
      imageURL: ArrivalImage1,
      type: "Outwear",
      name: "Shirt",
      price: "Rs 2000",
      tags: "New",
    },
    {
      imageURL: ArrivalImage1,
      type: "Outwear",
      name: "Shirt",
      price: "Rs 2000",
      tags: "Featured",
    },
    {
      imageURL: ArrivalImage1,
      type: "Outwear",
      name: "Shirt",
      price: "Rs 2000",
      tags: "New",
    },
    {
      imageURL: ArrivalImage1,
      type: "Outwear",
      name: "Shirt",
      price: "Rs 2000",
      tags: "Featured",
    },
  ];
  return (
    <section className="mx-36">
      <div className="mt-16 mb-8">
        <p className="uppercase text-center text-red-400">New Arrivals</p>
        <h2 className="text-5xl text-center mt-1.5">Latest Pieces</h2>
      </div>
      <div className="grid grid-cols-3 gap-9 ">
        {arrivalData.map((val, i) => {
          return (
            <div className="w-90 h-[450px] bg-stone-100 ">
              <div className="flex relative h-90 justify-between items-center  text-white uppercase">
                <div className="absolute top-1 z-10 flex justify-between w-full p-4">
                  <p>{val.type}</p>
                  <p className="bg-red-400 px-5 py-2 ">{val.tags}</p>
                </div>
                <img
                  src={val.imageURL}
                  alt=""
                  className="absolute top-0 w-full h-full"
                />
              </div>
              <div className="flex justify-between items-center mt-5 px-4">
                <div>
                  <h3 className="text-xl capitalize tracking-wider pb-1 ">{val.name}</h3>
                  <p className="text-red-300">{val.price}</p>
                </div>
                <div className="flex gap-4">
                  <HiShoppingBag
                    style={{ color: "#494646", fontSize: "20px" }}
                  />
                  <GoHeart style={{ color: "#494646", fontSize: "20px" }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ArrivalCard;
