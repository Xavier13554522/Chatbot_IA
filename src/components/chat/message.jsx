import React from 'react'
import  "tw-animate-css" ;
export const MessageUser = ({user,i,time}) => {

  return (<>
    <div className='flex justify-end w-ful' key={i}>
    <div className='bg-green-300 p-4 rounded-2xl h-fit max-w-4/5 mr-4 mt-3 animate-in slide-in-from-bottom-70 dark:bg-gray-500 dark:text-white transition'>
        <span className='text-[12px] text-gray-800 dark:text-gray-400'>Tu:</span>
    <p className='font-mono'>{user}</p>
        <div className='w-full text-end'>
        <span className='text-[10px]'>{time}</span>
        </div>
    </div>
      </div>
  </>
  )
}

export const MessageBot = ({bot,i,time}) => {
  return (
    <div className='flex justify-start items-end w-full' key={i}>

    <div className='bg-blue-300 p-4 rounded-2xl m-4 h-fit max-w-4/5 animate-in slide-in-from-bottom-70 dark:text-white dark:bg-blue-900 transition'>
        <span className='text-[12px] text-gray-800 dark:text-gray-400'>Bot:</span>
    <p className='font-mono'>{bot}</p>
        <div className='w-full text-end'>
        <span className='text-[10px]'>{time}</span>
        </div>
    </div>
      </div>
  )
}

