import React, { useEffect, useRef, useState } from 'react'

const ImageGrid = ({ data, setState, imgChange }) => {

    console.log(data);
    const containerRef = useRef(null);
    const imageRef = useRef(null);
    const [zoomStyle, setZoomStyle] = useState({});

    useEffect(() => {
        setState(data?.[0]);
    }, [data, setState]);


    const handleMouseMove = (e) => {
        const container = containerRef.current;
        const image = imageRef.current;
        const rect = container.getBoundingClientRect();

        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        setZoomStyle({
            transformOrigin: `${x}% ${y}%`,
            transform: 'scale(2)',
        });
    };

    const handleMouseLeave = () => {
        setZoomStyle({
            transform: 'scale(1)',
            transformOrigin: 'center',
        });
    };



    return (

        <div className='flex flex-col gap-y-2'>
            {/* Zoomable Image */}
            <div
                ref={containerRef}
                className='md:w-[450px] md:h-[480px] overflow-hidden relative  rounded-xs shadow-xs'
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <img
                    ref={imageRef}
                    src={imgChange}
                    alt=""
                    className='w-full h-full object-contain transition-all duration-5'
                    style={zoomStyle}
                />
            </div>

            {/* Thumbnail Images */}
            <div className='md:w-[450px] flex gap-x-1 items-center h-[100px] object-cover'>
                {
                    data?.map((item, index) => (
                        <img
                            key={index}
                            src={item}
                            alt=""
                            className='w-[24.3%] h-full object-contain  shadow-xs rounded-xs  cursor-pointer'
                            onClick={() => setState(item)}
                        />
                    ))
                }
            </div>
        </div>

    )
}

export default ImageGrid