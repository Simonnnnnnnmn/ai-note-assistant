from llm import send_messages
from memories.short_term import retrive_recent_conversations, retrive_rolling_summary

def handle_user_message(user_msg: str, conversation_id: int):
    summary, last_summarized_id = retrive_rolling_summary(conversation_id)
    recent_msg = retrive_recent_conversations(last_summarized_id, conversation_id)

    




