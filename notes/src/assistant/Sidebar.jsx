import "./Sidebar.css"
import { getMockMessages } from "../mock";


function Sidebar({conversations,
            onSelect, onUpdateMsg,
            onDisplay}) {
    
    async function updateCurrentConversation(id) {
        onSelect(id);
        const data = await getMockMessages(id);
        onUpdateMsg(data);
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