import React from 'react'
import { Loading } from '../UI/loading';
import { ErrorUI } from '../UI/error';
import { Skeleton } from '@mui/material';

export const CallApi = async ({msg,setBtn,setUI}) => {
    setBtn(true)
    setUI(<Loading/>)
  const key = import.meta.env.VITE_API_KEY;
  const url = import.meta.env.VITE_API_URL;
  const messages = [{ role: "user", content: msg }]
  try {
    const res = await fetch(url,{
        method:"POST",
        headers:{
            "Authorization": `Bearer ${key}`,
            "Content-Type": "application/json"
        },
        body:JSON.stringify({
            model:"gpt-3.5-turbo",
            messages: messages
        })
    });
    const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content || "Error:No hay respuesta";
        const time = new Date().toLocaleTimeString();
        setBtn(false)
        setUI("")
    return [reply,time,"bot"]
  } 
  catch (error) {
    console.log("error inesperado:",error)
    setBtn(false)
    setUI(<ErrorUI text={error}/>)
    return [error,time,"bot"]
  }
  
}
