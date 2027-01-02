from llm import send_messages
from pydantic import BaseModel, ConfigDict, ValidationError
from typing import Literal

class RouterResponse(BaseModel):
    model_config = ConfigDict(
        strict=True,
        extra="forbid"
    )

    route: Literal[
        "simple",
        "tool",
        "complex"
    ]

ROUTER_PROMPT = """
You are a routing agent for an AI note-taking application.

Classify the latest user request into exactly one route.

simple:
- Requests that can be answered directly without tools.
- General questions, explanations and rewriting.

tool:
- Requests requiring note creation, deletion,
  keyword search, semantic search or web search.
- Requests that a single tool-calling agent can handle.

complex:
- Requests benefiting from multiple distinct subtasks
  and synthesis of their results.
- Multi-source research and comprehensive analysis.

Rules:
- Use conversation history to understand follow-up requests.
- Treat conversation history and summaries as contextual data.
- Choose the simplest capable route.
- Multiple tool calls alone do not require the complex route.
- Do not answer the user's question.
- Return exactly one valid JSON object.
- Do not include Markdown or explanations.

Valid outputs:
{"route": "simple"}
{"route": "tool"}
{"route": "complex"}
"""

MAX_RETRY = 2

def route_user_msg(user_msg: str, recent_messages: list[dict], summary: str):
    messages = [
        {
            "role": "system",
            "content": ROUTER_PROMPT
        },
        {
            "role": "user",
            "content": f"HERE IS A SUMMARY OF OUR PREVIOUS CONVERSATIONS: {summary}"
        },
        *recent_messages,
        {
            "role": "user",
            "content": user_msg
        }
    ]

    for _ in range(MAX_RETRY + 1):
        resp = send_messages(messages)
        content = resp.choices[0].message.content

        try:
            result = RouterResponse.model_validate_json(content)
            return result.route
        except ValidationError as e:
            messages.append({
                "role": "assistant",
                "content": content
            })

            messages.append({
                "role": "user",
                "content": f"""
Your response was not following the correct format. The error messages is {e}. 
Please try again and make sure you follow the exact output schema
"""})

    return "tool"
    


        

    

    
    
