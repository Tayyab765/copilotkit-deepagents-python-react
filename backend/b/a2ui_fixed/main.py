# Doc: https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema ("Register the tool with your
# Deep Agent", apps/agent/main.py).
from deepagents import create_deep_agent
from src.a2ui_fixed_schema import search_flights
from langchain_openai import ChatOpenAI  # ADDED: for the model below

agent = create_deep_agent(
    tools=[search_flights],  # CHANGED: the doc's `...` placeholders dropped (doc: [search_flights, ...], ...)
    model=ChatOpenAI(model="gpt-6-luna", reasoning_effort="none"),  # ADDED: the page names no model; as on the other Deep Agents pages
)
