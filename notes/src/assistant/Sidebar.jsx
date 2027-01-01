import "./Sidebar.css"
import { getMockMessages } from "../mock";

const API_URL = import.meta.env.VITE_API_URL;

function Sidebar({conversations,
            onSelect, onUpdateMsg,
            onDisplay}) {
    
    async function updateCurrentConversation(id) {
        onSelect(id);
        try {
            const response = await fetch(`${API_URL}/messages/${id}`);
            
           
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            
            const result = await response.json();
            onUpdateMsg(result);
        }
       catch (err) {
        alert(err.message)
       }
    }

    return (
        <div className="Sidebar">
            <div>
                
                <button onClick={() => {
                    onSelect(null);
                    onUpdateMsg([]);
                }}>New Conversation</button>
            </div>

            <div className="conversations">
                {
                    conversations.map(
                        conversation => (
                            <button onClick={() => updateCurrentConversation(conversation.id)}
                            key={conversation.id}>
                                {conversation.title}
                            </button>
                        )
                    )
                }
            </div>
        </div>
    )
}

export default Sidebar
