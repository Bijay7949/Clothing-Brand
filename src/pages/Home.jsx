import React from "react";
import Header from "../components/Header";
import Herosection from "../components/Herosection";
import CollectionCard from "../components/CollectionCard";
import ArrivalCard from "../components/ArrivalCard";


import carouselImage from "../assets/images/Carousel.png";

function Home() {
   const slides = [
    {
      title: "Crafted with purpose",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
      buttonText: "Shop Now",
      buttonLink: "/shop",
      image: carouselImage,
    },
    {
      title: "New Arrivals",
      description: "Check out our latest handmade collections!",
      buttonText: "Explore",
      buttonLink: "/shop",
      image: carouselImage,
    },
    {
      title: "Premium Quality",
      description: "Quality you can trust with every product.",
      buttonText: "View Collection",
      buttonLink: "/shop",
      image: carouselImage,
    },
  ];
  return (
    <>
      <Header></Header>
      <Herosection></Herosection>
      <CollectionCard></CollectionCard>
      <ArrivalCard></ArrivalCard>
      

    </>
  );
}

export default Home;
