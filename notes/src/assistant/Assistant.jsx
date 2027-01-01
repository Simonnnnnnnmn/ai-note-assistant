import { useEffect, useState } from "react";
import ChatPanel from "./ChatPanel";
import Sidebar from "./Sidebar";
import { getMockConversations } from "../mock";
import "./Assistant.css";

const API_URL = import.meta.env.VITE_API_URL;

function Assistant() {
    const [displaySidebar, setDisplaySidebar] = useState(true);
    const [messages, setMessages] = useState([]);
    const [conversations, setConversations] = useState([]);
    const [activeConversationID, setActiveConversationID] = useState(null);

    useEffect(() => {
        async function retrieveConversations(){
            try {
                const response = await fetch(`${API_URL}/conversations`);
                
               
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                
                const result = await response.json();
                setConversations(result)
            }
           catch (err) {
            alert(err.message)
           }
        }

        retrieveConversations();
    }, []);

    return (
        <div className="Assistant">
            {displaySidebar && (
                <Sidebar conversations={conversations} onSelect={setActiveConversationID}
                onUpdateMsg={setMessages} onDisplay={() => setDisplaySidebar(false)} />
            )}
            <div className="toggleDisplay">
                <button onClick={() => setDisplaySidebar(prev => !prev)}>Close Sidebar</button>
            </div>
            <ChatPanel id={activeConversationID} messages={messages} onUpdateMsg={setMessages} />
        </div>
    );
}

export default Assistant;
