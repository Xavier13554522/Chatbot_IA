import React from 'react'

export const ErrorUI = ({text}) => {
  return (<>
    <div className='flex justify-start items-end w-full'>
    <div className='bg-red-300 p-4 rounded-2xl h-fit max-w-4/5 m-4 animate-in slide-in-from-bottom-70'>
        <span className='text-[12px] text-gray-800'>Error</span>
    <p className='font-mono'>Error Inesperado: {text}</p>
        <div className='w-full text-end'>
        <span className='text-[10px]'>{new Date().toLocaleTimeString()}</span>
        </div>
    </div>
      </div>
  </>
  )
}
