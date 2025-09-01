import React, { useEffect } from 'react'
import { FaMoon } from "react-icons/fa";
import { MdSunny } from "react-icons/md";
import { useState } from 'react';
export const ButtonTheme = () => {

    const [theme,setTheme] = useState(<FaMoon/>)
    //Este hooks que esta aqui es para que cuando cargue la pagina cargue el modo el cual 0
    // elegiste anteriormente
    useEffect(()=>{
        const localtheme = localStorage.getItem("theme")
        if(localtheme === "dark"){
            document.documentElement.classList.add("dark")
            localStorage.setItem("theme","dark")
            setTheme(<MdSunny/>)
        }
        else{
            document.documentElement.classList.remove("dark")
            localStorage.setItem("theme","light")
            setTheme(<FaMoon/>)
        }
    },[])
    
    //Esta funcion cambia y agrega al local storage el camio de tema
    const handleTheme = ()=>{
    if(document.documentElement.classList.contains("dark")){
        document.documentElement.classList.remove("dark")
        setTheme(<FaMoon/>)
        localStorage.setItem("theme","light")
        return
    }
    else{
        document.documentElement.classList.add("dark")
        localStorage.setItem("theme","dark")
        setTheme(<MdSunny/>)
        return
    }
    } 
  return (
    <button onClick={handleTheme} className='mx-auto my-4 bg-zinc-800 p-3 text-2xl text-white rounded-2xl dark:bg-blue-400  dark:text-amber-200 hover:scale-110 cursor-pointer transition'>{theme}</button>
  )
}
