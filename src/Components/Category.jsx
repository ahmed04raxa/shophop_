import React, { useEffect, useState } from 'react'
import { getData } from '../Context/DataContext'

const Category = () => {
    const { fetchAllProducts, categoryOnlyData } = getData();
    useEffect(() => {
        fetchAllProducts()
    }, [])


    return (
        <div className=''>
            <div className='max-w-6xl mx-auto py-12 px-4'>
                <div
                    className='flex gap-4 overflow-x-auto scrollbar-hide pr-8'
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {categoryOnlyData.map((item, index) => (
                        <button
                            key={index}
                            className='shrink-0 uppercase bg-blue-700 text-white px-3 py-1 rounded-md cursor-pointer'
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Category