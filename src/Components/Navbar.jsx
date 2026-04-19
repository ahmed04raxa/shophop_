import React, { useState } from 'react'
import { IoCartOutline, IoMenu, IoClose } from 'react-icons/io5'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../Context/CartContext'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const {cartItem} = useCart()

    return (
        <div className='bg-white py-3 shadow-2xl'>
            <div className='max-w-6xl mx-auto flex justify-between items-center px-4'>


                <Link to={"/"}>
                    <h1 className='font-bold text-3xl'>
                        SHOPHOP
                    </h1>
                </Link>


                <nav className='hidden md:flex gap-7 items-center'>
                    <ul className='flex gap-7 text-xl font-semibold'>
                        <NavLink to={"/"} className={({ isActive }) => isActive ? 'text-blue-700' : ''}><li>Home</li></NavLink>
                        <NavLink to={"/products"} className={({ isActive }) => isActive ? 'text-blue-700' : ''}><li>Products</li></NavLink>
                        <NavLink to={"/about"} className={({ isActive }) => isActive ? 'text-blue-700' : ''}><li>About Us</li></NavLink>
                        <NavLink to={"/contact"} className={({ isActive }) => isActive ? 'text-blue-700' : ''}><li>Contact Us</li></NavLink>
                    </ul>

                    <Link to={"/cart"} className='relative'>
                        <IoCartOutline className='h-7 w-7' />
                        <span className='bg-blue-700 px-2 rounded-full absolute -top-3 -right-3 text-white'>{cartItem.length}</span>
                    </Link>
                </nav>


                <div className='flex items-center gap-4 md:hidden'>
                    <Link to={"/cart"} className='relative'>
                        <IoCartOutline className='h-7 w-7' />
                        <span className='bg-blue-700 px-2 rounded-full absolute -top-3 -right-3 text-white'>0</span>
                    </Link>

                    <button onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <IoClose className='h-7 w-7' /> : <IoMenu className='h-7 w-7' />}
                    </button>
                </div>
            </div>


            {isOpen && (
                <div className='md:hidden'>
                    <ul className='flex flex-col items-start px-4 gap-5 py-5 text-lg font-semibold'>
                        <NavLink onClick={() => setIsOpen(false)} to={"/"} className={({ isActive }) => isActive ? 'text-red-600' : ''}>Home</NavLink>
                        <NavLink onClick={() => setIsOpen(false)} to={"/products"} className={({ isActive }) => isActive ? 'text-red-600' : ''}>Products</NavLink>
                        <NavLink onClick={() => setIsOpen(false)} to={"/about"} className={({ isActive }) => isActive ? 'text-red-600' : ''}>About Us</NavLink>
                        <NavLink onClick={() => setIsOpen(false)} to={"/contact"} className={({ isActive }) => isActive ? 'text-red-600' : ''}>Contact Us</NavLink>
                    </ul>
                </div>
            )}
        </div>
    )
}

export default Navbar