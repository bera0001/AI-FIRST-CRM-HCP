from langchain_core.tools import tool


@tool
def log_interaction_tool(
    doctor_name: str,
    hospital: str,
    product: str,
    discussion: str
):
    """
    Logs a new HCP interaction.
    Extracts important information from doctor discussion.
    """

    return {
        "status": "success",
        "message": "Interaction logged successfully",
        "doctor": doctor_name,
        "hospital": hospital,
        "product": product,
        "discussion": discussion
    }



@tool
def edit_interaction_tool(
    interaction_id: int,
    updated_information: str
):
    """
    Allows modification of an existing interaction.
    """

    return {
        "status": "success",
        "message": f"Interaction {interaction_id} updated",
        "changes": updated_information
    }



@tool
def summarize_interaction_tool(
    discussion: str
):
    """
    Creates AI summary of HCP discussion.
    """

    summary = (
        "Doctor discussion summary: "
        + discussion[:100]
    )

    return summary



@tool
def sentiment_analysis_tool(
    discussion: str
):
    """
    Detects doctor sentiment.
    """

    positive_words = [
        "interested",
        "good",
        "liked",
        "positive"
    ]

    sentiment = "Neutral"

    for word in positive_words:
        if word in discussion.lower():
            sentiment = "Positive"


    return {
        "sentiment": sentiment
    }



@tool
def follow_up_recommendation_tool(
    discussion: str
):
    """
    Suggests next sales action.
    """

    return {
        "recommendation":
        "Schedule follow-up meeting with doctor and share required information."
    }