import React from 'react'

interface InputProps{
    type?: string;
    placeholder?: string;   
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input = ({type = "text",placeholder,value,onChange=()=>{}}:InputProps) => {
  return (
    <div>
      <input placeholder={placeholder} value={value} onChange={onChange}></input>
    </div>
  )
}

export default Input
