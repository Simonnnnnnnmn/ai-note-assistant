import { useEffect, useState } from "react";
import ChatPanel from "./ChatPanel";
import Sidebar from "./Sidebar";
import { getMockConversations } from "../mock";
import "./Assistant.css";

function Assistant() {
    const [displaySidebar, setDisplaySidebar] = useState(true);
    const [messages, setMessages] = useState([]);
    const [conversations, setConversations] = useState([]);
    const [activeConversationID, setActiveConversationID] = useState(null);

    useEffect(() => {
        getMockConversations().then(setConversations);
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
