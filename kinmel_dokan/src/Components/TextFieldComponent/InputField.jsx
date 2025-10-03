import React from 'react'

const InputField = ({type,label,name,value,setState,placeholder,fontWeight,labelColor,divWidth,inputFieldWidth,border}) => {

  const handleInputOnchange=(e)=>{
    const {name,value}=e.target;
    setState(prev=>({
      ...prev,
      [name]:value
    }))
  }
 

  return (
    <div className={`flex flex-col gap-y-1 p-1 ${divWidth&&divWidth}`}>
        <label htmlFor={label} className={`text-[15px] ${labelColor?labelColor:'text-[#1E1E1E]'}  ${fontWeight?fontWeight:'font-medium'}`}>{label}</label>
        <input type={type?type:'text'} name={name} value={value} onChange={handleInputOnchange}  className={`p-2 rounded-sm px-3  ${border?border:'border-[1.5px] ring-1 border-gray-200 shadow-xs'} focus:ring-[1.5px] ring-gray-400  text-[14px] outline-none text-gray-700  ${inputFieldWidth&&inputFieldWidth} placeholder:text-gray-500 placeholder:font-normal`} placeholder={placeholder}/>
    </div>
  )
}

export default InputField