import React from 'react'
import { IoCartOutline } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../Context/CartContext'

const ProductCard = ({ item }) => {
    const navigate = useNavigate()
    const { addToCart } = useCart()

    return (
        <>
            <div className='border relative border-gray-100 rounded-2xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all p-2 h-max mt-10'>
                <img
                    src={item.images?.[0]}
                    alt={item.title}
                    className='bg-gray-100 aspect-square object-cover'
                    onClick={() => navigate(`${item.id}`)}
                />
                <h1 className='line-clamp-2 p-1 font-semibold'>{item.title}</h1>
                <p className='my-1 text-lg text-gray-800 font-bold'>${item.price}</p>
                <button onClick={() => addToCart(item)} className='bg-blue-700 px-3 py-2 text-xl rounded-md text-white w-full cursor-pointer flex gap-2 items-center justify-center font-semibold'><IoCartOutline className='w-6 h-6' /> Add To Cart</button>
            </div>
        </>

    )
}

export default ProductCard