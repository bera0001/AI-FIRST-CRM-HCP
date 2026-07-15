import os

from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langgraph.prebuilt import create_react_agent

from .tools import (
    log_interaction_tool,
    edit_interaction_tool,
    summarize_interaction_tool,
    sentiment_analysis_tool,
    follow_up_recommendation_tool
)


load_dotenv()


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY")
)


tools = [
    log_interaction_tool,
    edit_interaction_tool,
    summarize_interaction_tool,
    sentiment_analysis_tool,
    follow_up_recommendation_tool
]


agent = create_react_agent(
    llm,
    tools
)


def run_agent(message):

    prompt = f"""
You are an AI CRM assistant for pharmaceutical sales representatives.

Analyze the following HCP interaction and return ONLY in this format:

Summary:
<short summary>

Sentiment:
Positive / Neutral / Negative

Next Best Action:
<recommended next sales action>

Interaction:
{message}
"""

    response = agent.invoke(
        {
            "messages": [
                (
                    "user",
                    prompt
                )
            ]
        }
    )

    return response["messages"][-1].content