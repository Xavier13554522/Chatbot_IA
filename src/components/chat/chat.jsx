import React from 'react'
import { useState } from 'react';
import { MessageBox } from './messageBox';
import { InputMessage } from './inputMessage';

export const Chat = () => {
  //Estados para actualizar el mensaje,para tener el valor del input 
  const [message,setMessage] = useState([])
  const [input,setInput] = useState("")
  //Estados para desabilitar el boton cuando se envie un mensanje y para colocar un componente 
  //Para el loading y los errores
  const [btn,setBtn] = useState(false)
  const [UI , setUI] = useState("")

    return (<>
      <MessageBox UI={UI} message={message}/>

      <InputMessage btn={btn} input={input} setInput={setInput} setMessage={setMessage} message={message} setBtn={setBtn} setUI={setUI}/>

        </>
  )
}
