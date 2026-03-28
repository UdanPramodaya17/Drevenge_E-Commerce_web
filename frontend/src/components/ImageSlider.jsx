import React, { useState } from 'react'

function ImageSlider(props) {
    const images = props.images;
    const [activeImage, setActiveImag] = useState(0);

    return (
        <div className='w-full h-96 flex items-center flex-row relative aspect-square'>
            <img 
                src={images[activeImage]} 
                className='w-full aspect-square object-cover' 
            />

            <div className='absolute bottom-0 w-full h-[100px] backdrop-blur-lg bg-black/20'>
                <div className='w-full h-full flex items-center justify-center overflow-hidden'>
                    {images.map((image, index) => {
                        return (
                            <img
                                key={index}
                                onClick={() => setActiveImag(index)}
                                src={image}
                                className='w-16 h-16 cursor-pointer object-cover mx-2 border-2 border-white/40'
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    )
}

export default ImageSlider
