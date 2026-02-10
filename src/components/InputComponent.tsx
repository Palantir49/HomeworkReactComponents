import {useState } from "react"
import "../styles/Input.css"


interface InputCountProps {
    value: number,
    onChange: (value: number) => void
    min?: number,
    max?: number
}


export function InputCount ({

    value,
    onChange,

}: InputCountProps) {

    const [inputValue, setValue] = useState<string>(value.toString())

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value
        

        if (!/^\d*$/.test(newValue)) {
            onChange(0)
            return

        } 

        

        
        setValue(newValue)
  
        if (newValue !== '') {
            const numValue = parseInt(newValue, 10)
            if (!isNaN(numValue)) {
                onChange(numValue)
            }
        }
    }

    return (<div className="jokecount-input">

        <input type = "text"
               placeholder='Введите количестов шуток'
               className="jokecount-input-number"
               value={inputValue}
               onChange={handleChange}>
        </input>


    </div>)
}