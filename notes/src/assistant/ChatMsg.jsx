

function ChatMsg({messages}) {
    return (
        <div className="chat-messages">
            {
                messages.map(
                    message => (
                        <div className={message.role} key={message.id}>
                            {message.content}
                        </div>
                    )
                )
            }
        </div>
    )
}

export default ChatMsg