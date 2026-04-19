import React, { useContext, useEffect } from 'react';
import { DataContext } from '../Context/DataContext';
import Category from './Category';
const Hero = () => {
  const { data, fetchAllProducts } = useContext(DataContext);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const electronicItems = data?.filter(
    item => item.category === "smartphones" || item.category === "laptops"
  );

  const bannerItem = electronicItems?.[0];

  if (!bannerItem) return null;

  return (
    <section className="bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        
        <div className="flex-1 space-y-4 md:space-y-6 text-center md:text-left">
         
          <h1 className="text-white font-bold uppercase text-2xl md:text-4xl lg:text-5xl">
            {bannerItem.title}
          </h1>

          <p className="text-gray-400 md:text-lg">
            {bannerItem.description}
          </p>

          <button className="bg-blue-700 text-white px-6 py-2 rounded-md mt-4 font-bold text-2xl cursor-pointer">
            Shop Now
          </button>
        </div>

        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src={bannerItem.thumbnail}
            alt={bannerItem.title}
            className="rounded-full w-64 md:w-80 lg:w-112.5"
          />
        </div>
        
      </div>
      <Category/>
    </section>
  );
};
export default Hero;