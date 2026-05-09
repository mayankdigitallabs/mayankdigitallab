from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

print("Chat with Gemma 4 (type 'quit' or 'exit' to stop)\n")

while True:
    user_input = input("You: ")
    
    # Now both quit AND exit will stop the chat
    if user_input.lower() in ["quit", "exit", "bye"]:
        print("Goodbye!")
        break
    
    # Skip empty messages
    if user_input.strip() == "":
        print("Please type something!\n")
        continue
    
    try:
        response = client.models.generate_content(
            model="gemma-4-26b-a4b-it",
            contents=user_input
        )
        print(f"\nGemma: {response.text}\n")
    
    except Exception as e:
        print(f"\n⚠️ Error: Try again or check your internet connection\n")