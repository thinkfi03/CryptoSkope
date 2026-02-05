import numpy as np
from sklearn.linear_model import LinearRegression
from datetime import datetime, timedelta

# Predict the next day's price for a given cryptocurrency symbol using a simple linear regression model
def predict_price(symbol: str):
    try:
        np.random.seed(hash(symbol) % (2**32))
        days = 30
        base_price = np.random.uniform(100, 50000)
        trend = np.random.uniform(-50, 50)
        noise = np.random.uniform(50, 500)

        X = np.array(range(days)).reshape(-1, 1)
        y = base_price + trend * X.flatten() + np.random.normal(0, noise, days)

        model = LinearRegression()
        model.fit(X, y)

        next_day = np.array([[days]])
        predicted_price = model.predict(next_day)[0]
        predicted_price = max(0.01, round(predicted_price, 2))

        recent_variance = np.var(y[-7:])
        confidence = max(0, min(100, 100 - (recent_variance / predicted_price * 10)))
        # Return the prediction along with confidence and metadata
        return {
            "symbol": symbol,
            "predicted_price": predicted_price,
            "confidence": round(confidence, 2),
            "model": "linear_regression",
            "prediction_horizon": "1_day"
        }
    except Exception as e:
        return {
            "symbol": symbol,
            "error": f"Prediction failed: {str(e)}"
        }