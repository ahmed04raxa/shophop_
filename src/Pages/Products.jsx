import React, { useEffect, useState } from 'react'
import { getData } from '../Context/DataContext'
import FilterSection from '../Components/FilterSection'
import Loading from '../assets/Loading4.webm'
import ProductCard from '../Components/ProductCard'
import Pagination from '../Components/Pagination'
import Lottie from 'lottie-react'
import notFound from '../assets/notfound.json'

const Products = () => {
  const { data, fetchAllProducts } = getData()

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [brand, setBrand] = useState("All")
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchAllProducts()
  }, [])

  useEffect(() => {
    setPage(1)
  }, [search, category, brand])

  const handleCategoryChange = (e) => setCategory(e.target.value)
  const handleBrandsChange = (e) => setBrand(e.target.value)
  const pageHandler = (selectedPage) => setPage(selectedPage)

  const filteredData =
    data?.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category) &&
      (brand === "All" || item.brand === brand)
    ) || []

  const dynamicPage = Math.ceil(filteredData.length / 8)

  return (
    <div className='max-w-7xl mx-auto px-4 mb-10'>
      {data?.length > 0 ? (
        <div className='flex flex-col lg:flex-row gap-6 mt-4'>
          <div className='w-full lg:w-62.5'>
            <FilterSection
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
              brand={brand}
              setBrand={setBrand}
              handleCategoryChange={handleCategoryChange}
              handleBrandsChange={handleBrandsChange}
            />
          </div>

          <div className='flex flex-col w-full'>
            {filteredData.length > 0 ? (
              <>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                  {filteredData
                    .slice(page * 8 - 8, page * 8)
                    .map((item, index) => (
                      <ProductCard key={index} item={item} />
                    ))}
                </div>

                <div className='mt-8 flex justify-center'>
                  <Pagination
                    pageHandler={pageHandler}
                    page={page}
                    dynamicPage={dynamicPage}
                  />
                </div>
              </>
            ) : (
              <div className='flex flex-col justify-center items-center w-full mt-10'>
                <img
                  src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
                  alt="No products found"
                  className="w-500 sm:w-87.5"
                />
                <p className='text-gray-500 mt-4 text-5xl'>No products found</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className='flex items-center justify-center h-75'>
          <video muted autoPlay loop className='w-50'>
            <source src={Loading} type='video/webm' />
          </video>
        </div>
      )}
    </div>
  )
}

export default Products