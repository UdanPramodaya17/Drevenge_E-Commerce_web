// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import NoFound from '../components/NoFound';
// import ImageSlider from '../components/ImageSlider';
// import toast from 'react-hot-toast';
// import { addCart } from "../utils/cartFunction";

// const ProductOverView = () => {
//     const { id: productId } = useParams();

//     const [product, setProduct] = useState(null);
//     const [status, setStatus] = useState("loading");

//     const navigate = useNavigate();


//     useEffect(() => {
//         axios
//             .get(`${import.meta.env.VITE_BACKEND_URL}/api/products/product/${productId}`)
//             .then((res) => {
//                 if (res?.data?.message === "Product not found") {
//                     setStatus("not-found");
//                 } else {
//                     setProduct(res.data);
//                     setStatus("found");
//                 }
//             })
//             .catch(() => setStatus("not-found"));
//     }, [productId]);

//     function onAddtoCartClick() {
//         addCart(product.productId, 1);
//         toast.success("Added to cart");
//     }
//     function Bynow() {
//         navigate("/shipping", {
//             state: {
//                 items: [
//                     {
//                         productId: product.productId,
//                         quantity: 1
//                     }
//                 ]
//             }
//         });
//     }




//     return (
//         <div className="w-full min-h-[calc(100vh-100px)] px-4 py-6">

//             {/* Loading */}
//             {status === "loading" && (
//                 <div className="w-full h-full flex justify-center items-center">
//                     <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-400 border-b-accent"></div>
//                 </div>
//             )}

//             {/* Not Found */}
//             {status === "not-found" && <NoFound />}

//             {/* Found */}
//             {status === "found" && product && (
//                 <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-6">

//                     {/* LEFT: Image slider */}
//                     <div className="w-full md:w-1/2">
//                         <ImageSlider images={product.images} />
//                     </div>

//                     {/* RIGHT: Product details */}
//                     <div className="w-full md:w-1/2 flex flex-col gap-4">
//                         <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                             {product.productName}
//                         </h1>

//                         {/* Alt names */}
//                         <h2 className="text-gray-500 text-sm md:text-base">
//                             {product.altName?.join(" | ")}
//                         </h2>

//                         {/* Price */}
//                         <p className="text-xl text-gray-700 flex items-center gap-2">
//                             {product.price > product.lastPrice && (
//                                 <span className="line-through text-red-500">
//                                     LKR {product.price}
//                                 </span>
//                             )}
//                             <span className="font-semibold text-accent">
//                                 LKR {product.lastPrice}
//                             </span>
//                         </p>

//                         {/* Description */}
//                         <p className="text-gray-600 text-sm md:text-base leading-relaxed">
//                             {product.description}
//                         </p>

//                         {/* Button */}
//                         <button
//                             onClick={onAddtoCartClick}
//                             className="bg-accent text-white py-2 px-4 rounded-md text-sm md:text-base hover:opacity-90 transition w-full md:w-auto"
//                         >
//                             Add to Cart
//                         </button>


//                         {/* Button */}
//                         <button
//                             onClick={Bynow}
//                             className="bg-accent text-white py-2 px-4 rounded-md text-sm md:text-base hover:opacity-90 transition w-full md:w-auto"
//                         >
//                             ByNOW
//                         </button>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default ProductOverView;


import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import NoFound from '../components/NoFound';
import toast from 'react-hot-toast';
import { addCart } from "../utils/cartFunction";
import ProductReviews from '../components/ProductReviews';
// Note: We are implementing a custom gallery here for the "New Style", 
// so we don't strictly need the old ImageSlider component, but I'll keep the logic clean.

const ProductOverView = () => {
    const { id: productId } = useParams();

    const [product, setProduct] = useState(null);
    const [status, setStatus] = useState("loading");
    const [activeImage, setActiveImage] = useState(""); // State for the "Main" image

    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_BACKEND_URL}/api/products/product/${productId}`)
            .then((res) => {
                if (res?.data?.message === "Product not found") {
                    setStatus("not-found");
                } else {
                    setProduct(res.data);
                    // Set the first image as active by default
                    if (res.data.images && res.data.images.length > 0) {
                        setActiveImage(res.data.images[0]);
                    }
                    setStatus("found");
                }
            })
            .catch(() => setStatus("not-found"));
    }, [productId]);

    function onAddtoCartClick() {
        addCart(product.productId, 1);
        toast.success("Added to cart");
    }

    function Bynow() {
        navigate("/shipping", {
            state: {
                items: [{ productId: product.productId, quantity: 1 }]
            }
        });
    }

    const hasDiscount = product?.price > product?.lastPrice;
    const discountPercentage = hasDiscount
        ? Math.round(((product.price - product.lastPrice) / product.price) * 100)
        : 0;

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">

            {/* --- Loading --- */}
            {status === "loading" && (
                <div className="flex flex-col justify-center items-center h-screen">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
                </div>
            )}

            {/* --- Not Found --- */}
            {status === "not-found" && <NoFound />}

            {/* --- Product Content --- */}
            {status === "found" && product && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">

                    <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">

                        {/* --- LEFT: NEW PROFESSIONAL GALLERY STYLE --- */}
                        <div className="flex flex-col-reverse lg:flex-row gap-4 mb-10 lg:mb-0 lg:sticky lg:top-20">

                            {/* 1. Thumbnail Strip (Vertical on Desktop, Horizontal on Mobile) */}
                            <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto lg:max-h-[600px] scrollbar-hide">
                                {product.images?.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveImage(img)}
                                        className={`relative w-20 h-20 lg:w-24 lg:h-24 flex-shrink-0 border-2 rounded-lg overflow-hidden transition-all duration-200 ${activeImage === img ? 'border-black opacity-100' : 'border-transparent opacity-60 hover:opacity-100 hover:border-gray-300'
                                            }`}
                                    >
                                        <img
                                            src={img}
                                            alt={`Thumbnail ${index}`}
                                            className="w-full h-full object-contain bg-gray-50"
                                        />
                                    </button>
                                ))}
                            </div>

                            {/* 2. Main Active Image */}
                            <div className="relative flex-1 aspect-[4/5] lg:aspect-auto lg:h-[600px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 group">
                                <img
                                    src={activeImage || product.images?.[0]}
                                    alt={product.productName}
                                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                />

                                {/* Sale Badge on Image */}
                                {hasDiscount && (
                                    <span className="absolute top-4 left-4 bg-black text-white text-xs font-bold px-3 py-1 uppercase tracking-widest">
                                        Sale
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* --- RIGHT: Product Details (Minimal & Clean) --- */}
                        <div className="flex flex-col">

                            <div className="mb-2">
                                <span className="text-gray-500 text-sm font-medium tracking-wide uppercase">
                                    {product.category || "Exclusive"}
                                </span>
                            </div>

                            <h1 className="text-3xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4">
                                {product.productName}
                            </h1>

                            {/* Price Block */}
                            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-100">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-bold text-gray-900">
                                        LKR {product.lastPrice?.toLocaleString()}
                                    </span>
                                    {hasDiscount && (
                                        <span className="text-lg text-gray-400 line-through">
                                            {product.price?.toLocaleString()}
                                        </span>
                                    )}
                                </div>
                                {hasDiscount && (
                                    <span className="bg-red-50 text-red-600 px-2 py-1 rounded text-xs font-bold uppercase">
                                        Save {discountPercentage}%
                                    </span>
                                )}
                            </div>

                            {/* Description */}
                            <div className="mb-8">
                                <p className="text-gray-600 leading-relaxed text-base">
                                    {product.description}
                                </p>
                            </div>

                            {/* Tags / Features */}
                            {product.altName && (
                                <div className="flex flex-wrap gap-2 mb-10">
                                    {product.altName.map((tag, i) => (
                                        <span key={i} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={onAddtoCartClick}
                                    className="flex-1 py-4 bg-white border-2 border-black text-black font-bold text-sm uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 rounded-lg"
                                >
                                    Add to Cart
                                </button>
                                <button
                                    onClick={Bynow}
                                    className="flex-1 py-4 bg-black border-2 border-black text-white font-bold text-sm uppercase tracking-widest hover:bg-gray-900 hover:shadow-lg transition-all duration-300 rounded-lg"
                                >
                                    Buy Now
                                </button>
                            </div>

                           

                            {/* Footer Info */}
                            <div className="mt-8 space-y-3 text-sm text-gray-500">
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    <span>In Stock & Ready to Ship</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                    <span>Secure Payment Guaranteed</span>
                                </div>
                            </div>

                        </div>
                  
                    </div>

                    <ProductReviews productId={product.productId} />
                </div>
            )}
        </div>
    );
};

export default ProductOverView;