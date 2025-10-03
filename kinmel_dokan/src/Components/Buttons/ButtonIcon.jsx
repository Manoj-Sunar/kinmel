import React from 'react'

const ButtonIcon = ({ icon, label, type, pY, pX, border, borderColor, bgColor, width, textColor, borderRadius, fontWeight, fontSize }) => {
    return (
        <div className={`${width&&width}`}>
            <button type={type} className={` cursor-pointer ${pY && pY} ${pX && pX} ${border && border} ${borderColor && borderColor} ${bgColor && bgColor} ${width && width} ${fontWeight && fontWeight} ${fontSize && fontSize} ${borderRadius && borderRadius}  flex items-center justify-center gap-x-3`}>
                <span>{icon}</span>
                <span className={`${textColor && textColor}`}>{label}</span>
            </button>
        </div>
    )
}

export default ButtonIcon