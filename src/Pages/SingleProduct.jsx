import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from "../assets/Loading4.webm"
import Breadcrums from '../Components/Breadcrums'
import { IoCartOutline } from 'react-icons/io5'
import { useCart } from '../Context/CartContext'

const SingleProduct = () => {
    const params = useParams()
    const [singleProduct, setSingleProduct] = useState(null)
    const [qty, setQty] = useState(1)
    const { addToCart } = useCart()

    const getSingleProduct = async () => {
        try {
            const res = await axios.get(`https://dummyjson.com/products/${params.id}`)
            setSingleProduct(res.data || null)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getSingleProduct()
    }, [params.id])

    if (!singleProduct) {
        return (
            <div className='flex items-center justify-center h-screen'>
                <video muted autoPlay loop>
                    <source src={Loading} type='video/webm' />
                </video>
            </div>
        )
    }

    const OriginalPrice = Math.round(
        singleProduct.price +
        (singleProduct.price * singleProduct.discountPercentage / 100)
    )

    return (
        <div className='px-4 pb-4 md:px-0'>
            <Breadcrums title={singleProduct.title} />
            <div className='max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10'>
                <div className='w-full'>
                    <img
                        src={singleProduct.images?.[0]}
                        alt={singleProduct.title}
                        className='rounded-2xl w-full object-cover'
                    />
                </div>

                <div className='flex flex-col gap-6'>
                    <h1 className='md:text-3xl text-xl font-bold text-gray-800'>
                        {singleProduct.title}
                    </h1>

                    <div className='text-gray-700'>
                        {singleProduct.brand?.toUpperCase()} / {singleProduct.category?.toUpperCase()}
                    </div>

                    <p className='text-xl text-blue-700 font-bold'>
                        ${singleProduct.price}
                        <span className='bg-blue-700 text-white px-4 py-2 rounded-full ml-3'>
                            {singleProduct.discountPercentage}% OFF
                        </span>
                    </p>

                    <p className='text-gray-600'>
                        {singleProduct.description}
                    </p>

                    <div className='flex flex-col gap-4 mt-4'>
                        <div className='flex items-center gap-4'>
                            <label className='text-sm font-medium text-gray-700'>
                                Quantity:
                            </label>
                            <input
                                type="number"
                                min={1}
                                value={qty}
                                onChange={(e) => setQty(Number(e.target.value))}
                                className='w-20 border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-700'
                            />
                        </div>

                        <button
                            onClick={() => addToCart(singleProduct, qty)}
                            className='px-6 flex gap-2 py-2 text-lg bg-blue-700 text-white rounded-md w-fit'
                        >
                            <IoCartOutline className='w-6 h-6' />
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SingleProduct