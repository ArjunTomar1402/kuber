# You can either hardcode answers or use an LLM API
def answer_gold_question(question: str) -> str:
    gold_keywords = ["gold", "invest", "digital gold", "buy gold"]
    if any(word in question.lower() for word in gold_keywords):
        return "Gold is a safe investment. You can invest via Simplify Money app. Do you want to buy digital gold?"
    return "I can only assist with gold investments at the moment."
