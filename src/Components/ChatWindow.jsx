import Message from "./Message"
import { useState } from "react"


function ChatWindow(){
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([
        {
        text:input,
        sender:"user"
    }
    ]);
    const sendMessage = ()=>{
        if(input.trim() === ""){
            return
        }
        setMessages([...messages,
            {
                text:"Input",
                sender:"user"
        }])
    }
    return(
        <div>
            <div>
                {

                    messages.map((msg, index) => {
                        <Message 
                        key={index} 
                        text = {msg.text} 
                        sender = {msg.sender}/>
                    })
                    
                }
            </div>
            <div className="button-input">
                <input type="text" placeholder="Type a Message" value={input} onChange={(e)=> setInput(e.target.value)} />
                <button onClick={sendMessage} >Send</button>
            </div>
        </div>
    )
}

export default ChatWindow