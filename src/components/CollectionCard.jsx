import React from "react";
import collectionImage1 from "../assets/images/collection1.png";
import collectionImage2 from "../assets/images/collection2.jpg";
import collectionImage3 from "../assets/images/collection3.png";

function CollectionCard() {
  const collectionData = [
    {
      imageURL: collectionImage1,
      collectionType: "Summer Collection",
      pieceAvailable: "10 pieces",
    },
    {
      imageURL: collectionImage2,
      collectionType: "Winter Collection",
      pieceAvailable: "20 pieces",
    },
    {
      imageURL: collectionImage3,
      collectionType: "Autumn Collection",
      pieceAvailable: "10 pieces",
    },
  ];
  return (
    <div className="mt-7 mx-36 flex justify-between gap">
      {collectionData.map((val, i) => {
        return (
          <div
            key={i}
            className="relative h-96 w-80 bg-center  bg-cover"
            style={{ backgroundImage: `url(${val.imageURL})` }}
          >
            {/* <img
          src={collectionImage1}
          alt="image of an sweater"
          className="w-full h-full"
        /> */}
            <div className="absolute bottom-2 left-5">
              <h2 className="uppercase text-2xl font-bold text-white">
                {val.collectionType}
              </h2>
              <p className="uppercase">{val.pieceAvailable}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CollectionCard;
