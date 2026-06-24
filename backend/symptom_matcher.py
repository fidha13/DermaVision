from symptom_data import symptom_data

def predict_from_symptoms(user_text):

    user_text = user_text.lower()

    scores = {}

    for disease, symptoms in symptom_data.items():

        score = 0

        for symptom in symptoms:
            if symptom in user_text:
                score += 1

        scores[disease] = score

    best_match = max(scores, key=scores.get)

    return {
        "disease": best_match,
        "score": scores[best_match]
    }