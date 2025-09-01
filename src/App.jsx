
import { Chatbox } from './components/chat/chatbox'
import "./index.css"
import { Analytics } from "@vercel/analytics/react"
function App() {

  return (
    <>
    <Analytics/>
    <Chatbox/>
    </>
  )
}

export default App
