
import React from 'react'
import { IoIosSend } from "react-icons/io";
import { CallApi } from '../API/fetch';

export const InputMessage = ({btn,setBtn,input,setInput,setMessage,message,setUI}) => {
     const handleText = ()=>{
          const time = new Date().toLocaleTimeString();
          if(input.trim() === "") return;
          setMessage([...message,[input,time,"user"]])
          CallApi({msg:input,setBtn:setBtn,setUI:setUI}).then(data => setMessage((prev) => [...prev,data]))
          setInput("")
        }
        const handleInput = (e)=>{
          const text = e.target.value;
          setInput(text)
        }
  return (
    <div className='flex justify-between gap-1 w-full mt-2'>
            <textarea name='text'placeholder='Escribe tu mensaje'
            className='placeholder:text-gray-600 p-2.5 rounded-2xl border border-gray-200 w-full h-15 resize-none
            dark:border-gray-500 dark:bg-zinc-800 dark:placeholder:text-white dark:text-white transition'
            value={input} onChange={handleInput}></textarea>
    
            <button disabled={btn} className='flex justify-center items-center cursor-pointer p-3 rounded-2xl text-black
            bg-green-200 transition hover:bg-green-300 hover:scale-110 disabled:bg-red-400
            dark:bg-green-700 dark:text-white dark:hover:bg-green-900 dark:disabled:bg-red-900
            ' onClick={handleText}><IoIosSend size="2em"/></button>
        </div>
  )
}
