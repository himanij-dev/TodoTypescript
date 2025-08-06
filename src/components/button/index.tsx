
import React from 'react'

interface buttonProps {
  onClick?:  (e: React.MouseEvent<HTMLButtonElement>)  => void;
  title?: string;
}

const Button = ({onClick=()=>{},title}:buttonProps) => {
  return (
    <button onClick={onClick}>{title}</button>
  )
}

export default Button
