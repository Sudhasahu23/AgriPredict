# **App Name**: AgriPredict

## Core Features:

- Crop Yield Prediction: Predict crop yield (tons per hectare) using machine learning, incorporating factors like crop type, location, soil type, rainfall, temperature and humidity.
- Market Price Prediction: Predict the expected market price for the harvested crop based on historical data and predicted yield, using an external machine learning API tool. Factors like supply and demand, economic indicators, and seasonal trends will be passed as arguments to the tool to refine its calculations.
- Prediction Form: Interactive form for farmers to input crop details, location, and environmental factors to initiate predictions. The form includes validation to ensure accurate data is sent to the prediction models.
- Visual Analytics Dashboard: Display predicted yield, market price, historical trends, and profit estimations in an intuitive and visually appealing dashboard, with interactive charts for easy understanding. Charts use Recharts or Chart.js.
- Secure User Authentication: Implement email/password based authentication using Firebase Auth. Each user account is protected with JWT-based sessions and has protected routes that ensure the dashboard is accessible only to logged-in users.
- Prediction History Storage: Store all prediction results (yield, price, confidence score, input features) in Firestore, linked to the user who initiated the prediction. This allows farmers to track historical data and compare results.
- Estimated Profit Calculator: Provide a profit calculator based on predicted yield, market price, and farm size. It will dynamically estimate the profit farmers can expect and be prominently displayed in the analytics dashboard.

## Style Guidelines:

- Primary color: Moderate green (#8FBC8F) to evoke agriculture and growth.
- Background color: Pale greenish-white (#F5F5DC) providing a neutral backdrop to keep the app uncluttered.
- Accent color: Light tan (#D2B48C) for highlights and call-to-action buttons.
- Headline font: 'Belleza' sans-serif for an elegant yet accessible aesthetic. Body Font: 'Alegreya' serif. Note: currently only Google Fonts are supported.
- Use clean, simple icons representing crop types, weather conditions, and analytical data. Consistent in style, these icons visually enhance usability and comprehension.
- Implement a card-based layout with soft shadows, utilizing sidebar navigation for easy access to different sections of the app. Dashboard provides an overview of recent predictions and analytics.
- Subtle animations, like smooth transitions and chart updates, provide feedback to user interactions. Visual transitions on data updates create an engaging user experience without distracting from information.