import React from 'react'
import "tw-animate-css"
import { Skeleton } from '@mui/material'

export const Loading = () => {
  const bg = document.documentElement.classList.contains("dark") === true ? "#8282FF" : '#00f2'

  return (
    <div className='flex justify-start items-end w-full animate-in slide-in-from-bottom-70'>
        <Skeleton
        style={{borderRadius:20, margin:16}}
  sx={{ bgcolor: bg }}
  variant="rectangular"
  width={210}
  height={118}
/>
    </div>
  )
}
