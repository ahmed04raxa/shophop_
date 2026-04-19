import React, { useEffect, useState } from 'react'
import { getData } from '../Context/DataContext'

const FilterSection = ({
  search,
  setSearch,
  category,
  setCategory,
  brand,
  setBrand,
  handleCategoryChange,
  handleBrandsChange,
}) => {
  const { fetchAllProducts, categoryOnlyData, brandOnlyData } = getData()
  useEffect(() => {
    fetchAllProducts()
  }, [])

  return (
    <div className='bg-gray-100 mt-10 p-4 rounded-md h-max'>
      <input
        type="text"
        placeholder='Search ... '
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className='bg-white p-2 rounded-md border-gray-400 border-2'
      />

      <h1 className='mt-5 font-semibold text-xl'>Category</h1>
      <div className='flex flex-col gap-2 mt-3'>
        {categoryOnlyData?.map((item, index) => (
          <div key={index} className='flex gap-2'>
            <input
              type="checkbox"
              name={item}
              checked={category === item}
              value={item}
              onChange={handleCategoryChange}
              className='cursor-pointer'
            />
            <button className='cursor-pointer uppercase'>
              {item}
            </button>
          </div>
        ))}
      </div>

      <h1 className='mt-5 font-semibold text-xl'>Brand</h1>
      <select className='bg-white w-full p-2 border-2 rounded-md mt-5' value={brand} onChange={handleBrandsChange}>
        {
          brandOnlyData?.map((item, index) => (
            <option key={index} value={item} className='uppercase'>{item}</option>
          ))
        }
      </select>
      <button className="bg-blue-700 text-white px-6 py-2 rounded-md mt-4 cursor-pointer" onClick={() => { setSearch(''); setCategory('All'); setBrand('All') }}>Reset Filter</button>
    </div>
  )
}

export default FilterSection