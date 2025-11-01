import React from "react";
import Header from "@/Components/Header/Header";
import WhyUs from "@/Components/WhyUs/WhyUs";
import Collections from "@/Components/Collections/Collections";
import Store from "../../Components/Store/Store";
import GardenHero from "@/Components/GardenHero/GardenHero";

function Home() {
  return (
    <>
      <Header />
      <WhyUs />
      <Store />
      <GardenHero />
    </>
  );
}

export default Home;
