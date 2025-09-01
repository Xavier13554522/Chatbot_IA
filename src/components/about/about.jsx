import React from 'react'
import { FaGithubSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
export const About = () => {
  return (
    <div className='flex justify-end items-center gap-1 w-full mb-3'>
    <a href="https://github.com/Xavier13554522"className='
    dark:text-white hover:scale-120 transition' target='blank'><FaGithubSquare size="3em"/></a>
    <a href="https://www.linkedin.com/in/xavier-gomez-82a61237a/" className='
    text-blue-500 hover:scale-120 transition' target='blank'><FaLinkedin size="3em"/></a>
    </div>
  )
}
