import { useState } from "react";
import ChatInput from "./ChatInput";
import ChatMsg from "./ChatMsg";

const API_URL = import.meta.env.VITE_API_URL;

function ChatPanel({ messages, id }) {

    return (
        <div className="ChatPanel">
            <ChatMsg messages={messages} />
            <ChatInput id={id}/>
        </div>
    );
}

export default ChatPanel;
