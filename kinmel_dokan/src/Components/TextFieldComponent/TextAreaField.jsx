import React from 'react'

const TextAreaField = ({ label, name, value, setState, placeholder,rowValue,labelColor,fontWeight }) => {


    const handleTextAreaInputField=(e)=>{
        const {name,value}=e.target;
        setState(prev=>({
            ...prev,
            [name]:value,
        }))
    }

    return (
       
            <div className={`flex flex-col gap-y-1 ${labelColor?labelColor:'text-[#1E1E1E]'}`}>
               <label htmlFor={label} className={`text-[15px] ${labelColor?labelColor:'text-[#1E1E1E]'}  ${fontWeight?fontWeight:'font-medium'}`}>{label}</label>
                <textarea  name={name} value={value} onChange={handleTextAreaInputField} rows={rowValue} className='p-2 rounded-sm px-3 resize-none border placeholder:text-gray-500 text-[14px] outline-none border-gray-400 shadow-xs focus:ring-[0.8px] ring-gray-400' placeholder={placeholder}/>
            </div>
       
    )
}

export default TextAreaField