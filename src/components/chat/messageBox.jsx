import React from 'react'
import { MessageUser,MessageBot } from './message'
import { useRef,useEffect } from 'react'
export const MessageBox = ({message,UI}) => {
    //boxRef para que el scroll baje automaticamente cuando la caja se llena de mensajes
    const boxRef = useRef(null)
  
      useEffect(() => {
      if (boxRef.current) {
        boxRef.current.scrollTop = boxRef.current.scrollHeight;
      }
    }, [message]);

  return (
    <div id="box_message" ref={boxRef} className='flex flex-col w-full h-full bg-green-50 mb-1 rounded-2xl overflow-y-scroll dark:bg-zinc-800 transition mt-5 bar'>
          {message.map((msg,i) => (
            msg[2] === "user" ?
            <MessageUser user={msg[0]} i={i} time={msg[1]}/>
            :
            <MessageBot bot={msg[0]} i={i} time={msg[1]}/>
          ))}
          {UI}
        </div>
  )
}
