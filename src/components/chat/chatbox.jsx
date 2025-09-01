import React from 'react'
import { Chat } from './chat'
import { ButtonTheme } from '../UI/buttontheme'
import { About } from '../about/about'
import { Suspense } from 'react'
import { CircularProgress } from '@mui/material'
export const Chatbox = () => {
  //Hice esto asi porque tenia una estructura como ya preparada mentalmente,
  //pero cuando lo fui desarrollando se volvio un desorden y tuve que hacerlo 
  //asi en vez de colocarlo en el APP.jsx
  return (
    <div className='flex flex-col justify-center items-end m-4 w-dvw h-dvh'>
    <Chat/>
    <ButtonTheme/>
    <About/>
    </div>
  )
}
