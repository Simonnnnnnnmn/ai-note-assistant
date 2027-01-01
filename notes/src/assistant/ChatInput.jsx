import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function ChatInput(onUpdateMsg, id) {
    const [text, setText] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        const currentMsg = {
            id : crypto.randomUUID(),
            role: "user",
            "content": text
        }

        onUpdateMsg(prev => [...prev, currentMsg])
        
        try {
            const response = await fetch(`${API_URL}/assistant`, {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json', 
                },
                body: JSON.stringify({ id: id, content: text}), 
            });

        
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
        } catch (err) {
            alert(err.message);
        }
        setText("");
    }

    return (
        <form className="ChatInput" onSubmit={handleSubmit}>
            <input
                type="text"
                value={text}
                onChange={(event) => setText(event.target.value)} 
            />
            <button type="submit" >Submit</button>
        </form>
    );
}

export default ChatInput;
