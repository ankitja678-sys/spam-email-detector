# app.py

import streamlit as st
import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score

# -------------------------------
# Load Dataset
# -------------------------------

df = pd.read_csv("spam.csv", encoding='latin-1')

# Keep only needed columns
df = df[['v1', 'v2']]

# Rename columns
df.columns = ['label', 'message']

# Convert labels to numbers
df['label'] = df['label'].map({'ham': 0, 'spam': 1})

# -------------------------------
# Features and Labels
# -------------------------------

X = df['message']
y = df['label']

# Convert text into numbers
cv = CountVectorizer()

X = cv.fit_transform(X)

# -------------------------------
# Train/Test Split
# -------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# -------------------------------
# Model Training
# -------------------------------

model = MultinomialNB()

model.fit(X_train, y_train)

# -------------------------------
# Accuracy
# -------------------------------

y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

# -------------------------------
# Streamlit UI
# -------------------------------

st.title("📧 Spam Email Detector")

st.write(f"Model Accuracy: {accuracy:.2f}")

input_sms = st.text_area("Enter Message")

if st.button("Predict"):

    # Convert user text
    data = cv.transform([input_sms])

    # Prediction
    prediction = model.predict(data)

    # Output
    if prediction[0] == 1:
        st.error("🚨 Spam Message")
    else:
        st.success("✅ Not Spam")