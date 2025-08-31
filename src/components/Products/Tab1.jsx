import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

// Dried Fruit Imgs
import cashew from "../../assets/cashew.webp/";
import raisins from "../../assets/raisins.webp/";

// Spice and seeds Imgs
import Cumin from "../../assets/Cumin.webp/";
import Sesame from "../../assets/Seasme.webp/";
import fennel from "../../assets/fennel.webp/";
import Mustard from "../../assets/Mustard.webp/";
import Mustardker from "../../assets/Mustard-ker.webp/";
import Ajwain from "../../assets/Ajwain.webp/";
import Watermelon from "../../assets/Watermelon.webp/";
import Chia from "../../assets/chai-seeds-.webp/";
import Black from "../../assets/Black-pepper-.webp/";
import Cardamom from "../../assets/Cardemom-.webp/";
import Cinnamon from "../../assets/Cinnemon.webp/";
import Clove from "../../assets/clove3.webp/";
import Turmeric from "../../assets/Turmeric3.webp/";
import Ginger from "../../assets/Dry-Ginger.webp/";
import Pumpkin from "../../assets/Pumkin-Seeds.webp/";
import Dill from "../../assets/Dill-Seeds.webp/";
import coriander from "../../assets/Corriender.webp/";
import flax from "../../assets/flex.webp/";
import fenugreek from "../../assets/Fenungrek-.webp/";
import DryChilli from "../../assets/Dry-Red.webp/";

// Coconut Imgs
import CoconutShell from "../../assets/coconut-shell.webp/";
import cocoPeat from "../../assets/coco-peat.webp/";
import coconutPowder from "../../assets/Coconut-Powder.webp/";
import copra from "../../assets/copra.webp/";
import coconutOil from "../../assets/natural-healthy.webp/";
import carobana from "../../assets/Activated-Carbon.webp/";
import fiber from "../../assets/Coir-Fiber.webp/";
import SemiHusked from "../../assets/SemiHusked.webp/";
import bags from "../../assets/close-up.webp/";

// Spice-Powder Imgs
import cuminPowder from "../../assets/Cumin-Powder.webp/";
import fennelPowder from "../../assets/Fennel-Powder.webp/";
import ajwainPowder from "../../assets/Ajwain-Seed-Powder.webp/";
import mustardPowder from "../../assets/Mustard-Powder.webp/";
import TurmicPowder from "../../assets/Tumric-Powder.webp/";
import corianderPowder from "../../assets/Coriander-Powder.webp/";
import fenugreekPowder from "../../assets/Fenugreek-Seed-Powder.webp/";
import RedChilliPowder from "../../assets/Red-Chilli-Powder.webp/";
import curryPowder from "../../assets/curry-powder.webp/";
import cardamomPowder from "../../assets/Cardamom-Powder.webp/";
import whiteOnionPowder from "../../assets/While-onion-Powder.webp/";
import garlicPowder from "../../assets/Garlic-Powder.webp/";
import gingerPowder from "../../assets/Ginger-Powder.webp/";
import ChakkiAtta from "../../assets/Chakki-Fresh-Atta.webp/";
import riceFlour from "../../assets/Rice-Flour.webp/";
import Millets from "../../assets/Millets.webp/";
import Rice from "../../assets/Rice.webp/";
import Quiona from "../../assets/Quinua.webp/";
import Peanuts from "../../assets/Peanut.webp/";
import soyaBeans from "../../assets/Soya-Beans.webp/";


const ProductTabs = () => {
  const tabs = [
    "Spices, Seeds & Roasted Spices",
    "Coconut Products",
    "Powdered Spices and Grain",
    "Dried Fruits and Others",
  ];
  


  const products = {
    "Spices, Seeds & Roasted Spices": [
      { name: "Cumin Seed", img: Cumin },
      { name: "Fennel Seeds | Roasted", img: fennel },
      { name: "Sesame Seeds | Roasted", img: Sesame },
      { name: "Coriander Seeds | Roasted", img: coriander },
      { name: "Flax Seeds | Roasted", img: flax },
      { name: "Mustard Seeds", img: Mustard },
      { name: "Mustard Kernels", img: Mustardker },
      { name: "Dill Seeds I Roasted", img: Dill },
      { name: "Ajwain Seeds I Roasted", img: Ajwain },
      { name: "Fenugreek Seeds", img: fenugreek },
      { name: "Watermelon Seeds", img: Watermelon },
      { name: "Chia Seeds", img: Chia },
      { name: "Black Pepper", img: Black },
      { name: "Cardamom", img: Cardamom },
      { name: "Cinnamon", img: Cinnamon },
      { name: "Clove", img: Clove },
      { name: "Turmeric", img: Turmeric },
      { name: "Dry Ginger", img: Ginger },
      { name: "Whole Dried Red Chillies", img: DryChilli },
      { name: "Pumpkin Seeds", img: Pumpkin },
    ],

    "Coconut Products": [
      { name: "Fully Husked", img: CoconutShell },
      { name: "Semi-Husked Coconuts", img: SemiHusked },
      { name: "Edible Copra", img: copra },
      { name: "Desiccated Coconut Powder", img: coconutPowder },
      { name: "Virgin Coconut Oil", img: coconutOil },
      { name: "Activated Carbon", img: carobana },
      { name: "Coir Fibe", img: fiber },
      { name: "Coco Peat", img: cocoPeat },
      { name: "Coco Grow Bags", img: bags },
    ],

    "Powdered Spices and Grain": [
      { name: "Cumin Powder", img: cuminPowder },
      { name: "Fennel Powder", img: fennelPowder },
      { name: "Ajwain Seed Powder", img: ajwainPowder },
      { name: "Mustard Powder", img: mustardPowder },
      { name: "Turmeric Powder", img: TurmicPowder },
      { name: "Coriander Powder", img: corianderPowder },
      { name: "Fenugreek Seed Powder", img: fenugreekPowder },
      { name: "Red Chilli Powder", img: RedChilliPowder },
      { name: "Curry Powder", img: curryPowder },
      { name: "Cardamom Powder", img: cardamomPowder },
      { name: "White Onion Powder", img: whiteOnionPowder },
      { name: "Garlic Powder", img: garlicPowder },
      { name: "Ginger Powder", img: gingerPowder },
      { name: "Chakki Fresh Atta", img: ChakkiAtta },
      { name: "Rice Flour", img: riceFlour },
      { name: "Millets", img: Millets },
      { name: "Rice", img: Rice },
      { name: "Quinoa", img: Quiona },
      { name: "Peanut / Ground Nut", img: Peanuts },
      { name: "Soya Beans", img: soyaBeans },
    ],

    "Dried Fruits and Others": [
      { name: "Cashew", img: cashew },
      { name: "Raisins", img: raisins },
    ],
  };

  const location = useLocation();
  const defaultTab = location.state?.tab || tabs[0];
  const [activeTab, setActiveTab] = useState(defaultTab);

  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (location.state?.tab) {
      setActiveTab(location.state.tab);
    }
  }, [location.state]);

  return (
    <div className="w-full max-w-6xl mx-auto py-10">
      {/* Tab Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-md border font-medium transition ${
              activeTab === tab
                ? "bg-green-800 text-white border-green-800"
                : "bg-white text-green-800 border-green-800 hover:bg-green-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products[activeTab].map((product, index) => (
          <div
            key={index}
            className="flex flex-col items-center shadow-md rounded-xl overflow-hidden border"
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-40 object-cover"
            />
            <div className="w-full bg-green-800 text-white text-center py-2">
              {product.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductTabs;


