import Sidebar  from "./Components/Sidebar";
import Message from "./Components/Message";
import ChatWindow from "./Components/ChatWindow";
import "./App.css"

function App(){
  return(
    <div>
      <Sidebar/>
      <ChatWindow/>
      <Message/>
    </div>
  )
}

export default App