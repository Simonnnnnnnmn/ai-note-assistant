from note_service import search_note, add_note, delete_notes
from tavily import TavilyClient
from dotenv import load_dotenv
import os
from pydantic import BaseModel, ConfigDict, Field

load_dotenv()

def web_search(query: str, max_results: int = 5):
    client = TavilyClient(os.environ["TAVILY_API_KEY"])
    response = client.search(
        query=query,
        search_depth="basic",
        max_results=max_results,
    )

    return response["results"]


TOOL_CALL_MAP = {
    "add_note": add_note,
    "delete_notes": delete_notes,
    "search_note": search_note,
    "web_search": web_search
}

class SearchNoteArgs(BaseModel):  
    model_config = ConfigDict(
        strict=True,
        str_strip_whitespace=True,
        extra="forbid"
    )

    keyword: str = Field(
        max_length=50,
        min_length=1
    )

class AddNotesArgs(BaseModel):
    model_config = ConfigDict(
        strict=True,
        extra="forbid"
    )

    content: str = Field(
        max_length=5000,
        min_length=1
    )

class DeleteNotesArgs(BaseModel):
    model_config = ConfigDict(
        strict=True,
        extra="forbid",
        str_strip_whitespace=True
    )

    id: int

class SearchWebsiteArgs(BaseModel):
    model_config = ConfigDict(
        strict=True,
        extra="forbid"
    )

    query: str = Field(
        min_length=1
    )

    max_results: int = Field(
        default=5,
        ge=1
    )

TOOL_SCHEMA_MAP = {
    "add_note": AddNotesArgs,
    "delete_notes": DeleteNotesArgs,
    "search_note": SearchNoteArgs,
    "web_search": SearchWebsiteArgs
}


tools = [
    {
        "type": "function",
        "function": {
            "name": "search_note",
            "description": "Search notes that contains the specified keyword. This is keyword search not semantic search",
            "parameters": SearchNoteArgs.model_json_schema()
        },
    },
    {
       "type": "function",
        "function": {
            "name": "add_note",
            "description": "Add a note to the backend notes database with the specified content",
            "parameters": AddNotesArgs.model_json_schema()
        }, 
    },
    {
        "type": "function",
        "function": {
            "name": "delete_notes",
            "description": (
    "Delete an existing note from the database by its ID. "
    "Only use this tool when the user requests deletion."
),
            "parameters": DeleteNotesArgs.model_json_schema()
        }, 
    },
        {
        "type": "function",
        "function": {
            "name": "web_search",
            "description": "Search the internet for anything that you do not know and you are unsure of.\n"
"Use this tool when you don't know what the user is talking about or the user explicitly instruct you to search for something"
"in the internet or you think it would be helpful to first do some web search to make your response more accurate\n"
"Do not use this tool when you can answer the user's question using your internal knowledge"
"this function will returns a list of search results, each containing the content and other meta data about the search result"
        ,
            "parameters": SearchWebsiteArgs.model_json_schema(),
        },
    },
]

