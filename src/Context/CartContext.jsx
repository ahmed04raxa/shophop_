import { createContext, useContext, useState } from "react"
import { toast } from "react-toastify"

export const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
    const [cartItem, setCartItem] = useState([])

    const addToCart = (product) => {
        setCartItem((prev) => {
            const itemInCart = prev.find((item) => item.id === product.id)

            if (itemInCart) {
                toast.success("Product quantity increased!")
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }

            toast.success("Product is added to cart!")
            return [...prev, { ...product, quantity: 1 }]
        })
    }

    const updateQuantity = (productId, action) => {
        setCartItem((prev) => {
            const updated = prev
                .map((item) => {
                    if (item.id !== productId) return item

                    let newQty = item.quantity

                    if (action === "increase") {
                        newQty += 1
                        toast.success("Quantity is increased!")
                    }

                    if (action === "decrease") {
                        newQty -= 1
                        toast.success("Quantity is decreased!")
                    }

                    return newQty > 0 ? { ...item, quantity: newQty } : null
                })
                .filter(Boolean)

            return updated
        })
    }

    const deleteItem = (productId) => {
        setCartItem((prev) => prev.filter((item) => item.id !== productId))
        toast.success("Product is deleted from cart!")
    }

    return (
        <CartContext.Provider
            value={{ cartItem, setCartItem, addToCart, updateQuantity, deleteItem }}
        >
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)