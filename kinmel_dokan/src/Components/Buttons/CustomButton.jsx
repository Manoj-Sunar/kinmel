import React from 'react'

const CustomButton = ({type,pY,pX,border,borderColor,bgColor,width,text,textColor,borderRadius,fontWeight,fontSize}) => {
  return (
    <div className={`${width?width:'w-fit'} rounded-sm `}>
        <button type={type} className={`${pY&&pY} ${pX&&pX} ${border&&border} ${borderColor&&borderColor} ${bgColor&&bgColor} ${width&&width} ${textColor} ${borderRadius&&borderRadius} ${fontWeight&&fontWeight} ${fontSize&&fontSize} cursor-pointer`}>{text}</button>
    </div>
  )
}

export default CustomButton