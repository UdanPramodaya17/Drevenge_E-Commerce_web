// import axios from 'axios'
// import React, { useEffect, useState } from 'react'
// import { DeleteItem } from '../utils/cartFunction'

// function CartCard({ productId, qty }) {
//     const [product, setProduct] = useState(null)
//     const [loaded, setLoaded] = useState(false)

//     useEffect(() => {
//         const fetchProduct = async () => {
//             try {
//                 const url = import.meta.env.VITE_BACKEND_URL + "/api/products/product/" + productId
//                 console.log("Fetching product:", url)
//                 const res = await axios.get(url)
//                 if (res.data) {
//                     setProduct(res.data)
//                 } else {
//                     console.warn(`Product ${productId} not found, removing from cart`)
//                     DeleteItem(productId)
//                 }
//             } catch (err) {
//                 console.error(`Error fetching product ${productId}:`, err)
//                 DeleteItem(productId)
//             } finally {
//                 setLoaded(true)
//             }
//         }

//         fetchProduct()
//     }, [productId])

//     if (!loaded) {
//         return (
//             <tr>
//                 <td colSpan="6" className="text-center p-4">Loading...</td>
//             </tr>
//         )
//     }

//     if (!product) {
//         return null // skip rendering if product not found
//     }

//     const safePrice = Number(product.lastPrice || 0)
//     const totalPrice = safePrice * qty

//     return (
//         <tr className='hover:bg-accent hover:text-white cursor-pointer'>
//             <td className='border p-2'>
//                 <img
//                   src={product.images?.[0] || ""}
//                   className='w-[90px] h-[90px] object-cover mx-auto'
//                   alt={product.productName || "Product image"}
//                 />
//             </td>
//             <td className='text-center border p-2'>{product.productName}</td>
//             <td className='text-center border p-2'>{productId}</td>
//             <td className='text-center border p-2'>{qty}</td>
//             <td className='text-center border p-2'>{safePrice.toFixed(2)}</td>
//             <td className='text-center border p-2'>{totalPrice.toFixed(2)}</td>
//         </tr>
//     )
// }

// export default CartCard

import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { DeleteItem } from '../utils/cartFunction'

function CartCard({ productId, qty }) {
    const [product, setProduct] = useState(null)
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const url = import.meta.env.VITE_BACKEND_URL + "/api/products/product/" + productId
                const res = await axios.get(url)
                if (res.data) {
                    setProduct(res.data)
                } else {
                    DeleteItem(productId)
                }
            } catch (err) {
                console.error(`Error fetching product ${productId}:`, err)
                DeleteItem(productId)
            } finally {
                setLoaded(true)
            }
        }

        fetchProduct()
    }, [productId])

    if (!loaded) {
        return (
            <div className="p-4 text-center text-gray-400 text-sm animate-pulse">
                Loading product...
            </div>
        )
    }

    if (!product) {
        return null 
    }

    const safePrice = Number(product.lastPrice || 0)
    const totalPrice = safePrice * qty

    // ✅ CHANGED: Used div + flexbox instead of tr/td
    return (
        <div className='flex flex-wrap md:flex-nowrap items-center gap-4 py-4 w-full'>
            
            {/* Image Section */}
            <div className='w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden border border-gray-200'>
                <img
                  src={product.images?.[0] || ""}
                  className='w-full h-full object-cover'
                  alt={product.productName || "Product image"}
                />
            </div>

            {/* Details Section */}
            <div className='flex-1 min-w-0'>
                <h3 className='text-base font-bold text-gray-900 truncate'>
                    {product.productName}
                </h3>
                <p className='text-xs text-gray-500'>ID: {productId}</p>
                <div className='block md:hidden mt-1 text-xs text-gray-500'>
                    LKR {safePrice.toFixed(2)} x {qty}
                </div>
            </div>

            {/* Price/Qty Section (Desktop Layout) */}
            <div className='hidden md:flex items-center gap-8'>
                <div className='text-sm text-gray-600'>
                    <span className='text-xs text-gray-400 mr-1'>Qty:</span>
                    {qty}
                </div>
                <div className='text-sm font-medium text-gray-900 w-24 text-right'>
                    LKR {safePrice.toFixed(2)}
                </div>
            </div>

            {/* Total Price Section */}
            <div className='text-right min-w-[80px]'>
                <p className='text-sm font-bold text-black'>
                    LKR {totalPrice.toFixed(2)}
                </p>
            </div>
        </div>
    )
}

export default CartCard
