import React, { useContext } from 'react'
import { Context } from '../../StateManagement/ContextAPI'

const Colors = ({ colors, height, width, productId }) => {

    const { selectColor, setSelectColor } = useContext(Context);

    const handleSelectColors = () => {

        setSelectColor(prev => {
            const prevColors = prev[productId] || [];

            const newColors = prevColors.includes(colors)

                ? prevColors.filter(c => c !== colors)
                : [...prevColors, colors];

            return {
                ...prev,
                [productId]: newColors,
            };
        });
    };

    const isSelected = selectColor[productId]?.includes(colors);

    return (
        <>
            <div onClick={handleSelectColors} className={`${isSelected ? ' shadow-sm border-3  border-[#f9c301]   rounded-[50px] ' : ""} flex items-center justify-center`}>
                <input type='text' className={`bg-[${colors}]-500 ${width} outline-none    p-1 rounded-[50px] ${height} shadow-xs  cursor-pointer`} style={{ backgroundColor: `${colors}` }} readOnly />
            </div>
        </>
    )
}

export default Colors