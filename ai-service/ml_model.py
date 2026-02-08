"""
Machine Learning Model for Fake News Detection
Uses TF-IDF + Logistic Regression
"""

import pickle
import os
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import numpy as np

class FakeNewsMLModel:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(max_features=5000, ngram_range=(1, 2))
        self.model = LogisticRegression(max_iter=1000, random_state=42)
        self.is_trained = False
        self.model_path = "fake_news_model.pkl"
        self.vectorizer_path = "tfidf_vectorizer.pkl"
        
        # Try to load existing model
        self.load_model()
    
    def train(self, texts, labels):
        """
        Train the ML model
        texts: list of news articles
        labels: list of 0 (real) or 1 (fake)
        """
        print("Training ML model...")
        
        # Convert text to TF-IDF features
        X = self.vectorizer.fit_transform(texts)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, labels, test_size=0.2, random_state=42
        )
        
        # Train model
        self.model.fit(X_train, y_train)
        
        # Evaluate
        y_pred = self.model.predict(X_test)
        accuracy = accuracy_score(y_test, y_pred)
        
        print(f"Model trained! Accuracy: {accuracy:.2%}")
        print("\nClassification Report:")
        print(classification_report(y_test, y_pred, target_names=['Real', 'Fake']))
        
        self.is_trained = True
        self.save_model()
        
        return accuracy
    
    def predict(self, text):
        """
        Predict if news is fake or real
        Returns: (verdict, confidence, explanation)
        """
        if not self.is_trained:
            # Use default training data if model not trained
            self.train_with_default_data()
        
        # Transform text
        X = self.vectorizer.transform([text])
        
        # Get prediction
        prediction = self.model.predict(X)[0]
        probabilities = self.model.predict_proba(X)[0]
        
        # Get confidence
        confidence = max(probabilities) * 100
        
        # Determine verdict
        if prediction == 1:
            verdict = "fake"
            explanation = f"ML model detected fake news patterns (confidence: {confidence:.1f}%)"
        else:
            verdict = "real"
            explanation = f"ML model verified as legitimate news (confidence: {confidence:.1f}%)"
        
        # Add feature importance explanation
        feature_names = self.vectorizer.get_feature_names_out()
        feature_importance = self.model.coef_[0]
        
        # Get top features
        X_array = X.toarray()[0]
        important_features = []
        for idx in np.argsort(np.abs(X_array * feature_importance))[-5:]:
            if X_array[idx] > 0:
                important_features.append(feature_names[idx])
        
        if important_features:
            explanation += f". Key indicators: {', '.join(important_features[:3])}"
        
        return verdict, confidence, explanation
    
    def save_model(self):
        """Save trained model to disk"""
        with open(self.model_path, 'wb') as f:
            pickle.dump(self.model, f)
        with open(self.vectorizer_path, 'wb') as f:
            pickle.dump(self.vectorizer, f)
        print("Model saved successfully!")
    
    def load_model(self):
        """Load trained model from disk"""
        if os.path.exists(self.model_path) and os.path.exists(self.vectorizer_path):
            try:
                with open(self.model_path, 'rb') as f:
                    self.model = pickle.load(f)
                with open(self.vectorizer_path, 'rb') as f:
                    self.vectorizer = pickle.load(f)
                self.is_trained = True
                print("ML model loaded successfully!")
            except Exception as e:
                print(f"Could not load model: {e}")
                self.is_trained = False
        else:
            print("No pre-trained model found. Will train on first use.")
    
    def train_with_default_data(self):
        """Train with default fake/real news examples"""
        print("Training with default dataset...")
        
        # Fake news examples
        fake_news = [
            "BREAKING!!! Doctors don't want you to know this SECRET cure for cancer! Forward to all groups!",
            "SHOCKING discovery! This miracle cure will blow your mind! Big Pharma is hiding this from you!",
            "URGENT! Share this before it gets deleted! Government doesn't want you to see this!",
            "One weird trick that scientists hate! Cures all diseases instantly!",
            "You won't believe what happened next! This will change everything!",
            "Secret cure for diabetes discovered! Doctors are shocked! Share immediately!",
            "BREAKING: Government hiding the truth about vaccines! Wake up people!",
            "Miracle weight loss pill that celebrities don't want you to know about!",
            "URGENT: WhatsApp will be paid from tomorrow! Forward to 10 people!",
            "Shocking truth revealed! Mainstream media won't tell you this!",
            "Natural home remedy cures cancer in 3 days! Big Pharma hates this!",
            "BREAKING NEWS: Aliens confirmed by government! Share before deleted!",
            "You won't believe this amazing discovery! Click here now!",
            "Secret government conspiracy exposed! They don't want you to know!",
            "Miracle cure found! Doctors hate him for revealing this secret!",
            "URGENT: New virus outbreak! Forward to everyone immediately!",
            "Shocking celebrity scandal! You must see this before it's removed!",
            "Amazing weight loss secret! Lose 20kg in 1 week guaranteed!",
            "Government covering up the truth! Wake up and share this!",
            "Unbelievable medical breakthrough! Cures everything naturally!",
        ]
        
        # Real news examples
        real_news = [
            "According to the official CBSE notification dated January 15, 2026, the board examination dates have been announced on cbse.gov.in",
            "The Ministry of Health announced new guidelines for hospitals in an official press release today",
            "Reuters reports that the Reserve Bank of India announced new monetary policy changes",
            "According to a study published in Nature journal, researchers found new evidence about climate change",
            "The Supreme Court announced a new judgment today regarding education policy, as reported by PTI",
            "The Indian Express reports that the government has released new admission guidelines for universities",
            "According to official sources, the examination schedule has been updated on the university website",
            "BBC News reports that scientists have made progress in renewable energy research",
            "The Hindu reports that Parliament passed a new education reform bill today",
            "According to the official government website, new policies have been implemented",
            "Research published in Science journal shows promising results in medical trials",
            "The Times of India reports that NCERT has updated the curriculum for the new academic year",
            "According to official data from the Ministry of Education, enrollment rates have increased",
            "CNN reports that international climate summit reached new agreements",
            "The official notification from UGC states that new regulations will be implemented",
            "According to the press release from the Department of Health, vaccination drive continues",
            "NDTV reports that the government announced infrastructure development plans",
            "Research from MIT shows advancements in artificial intelligence technology",
            "The official statement from the Election Commission confirms voting dates",
            "According to WHO guidelines, new health protocols have been recommended",
        ]
        
        # Combine data
        texts = fake_news + real_news
        labels = [1] * len(fake_news) + [0] * len(real_news)  # 1=fake, 0=real
        
        # Train model
        self.train(texts, labels)

# Initialize global model
ml_model = FakeNewsMLModel()

if __name__ == "__main__":
    # Test the model
    print("\n" + "="*50)
    print("Testing ML Model")
    print("="*50 + "\n")
    
    test_cases = [
        "BREAKING!!! Secret cure for cancer! Doctors hate this!",
        "According to official CBSE notification, exam dates announced",
        "URGENT! Forward to all groups before deleted!",
        "Reuters reports that the government announced new policy"
    ]
    
    for text in test_cases:
        verdict, confidence, explanation = ml_model.predict(text)
        print(f"\nText: {text[:60]}...")
        print(f"Verdict: {verdict.upper()}")
        print(f"Confidence: {confidence:.1f}%")
        print(f"Explanation: {explanation}")
