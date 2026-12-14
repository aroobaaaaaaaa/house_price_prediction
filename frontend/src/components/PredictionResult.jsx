import React from 'react';
import './PredictionResult.css';

const INR_TO_PKR = 2.97;

const PredictionResult = ({ price, isLoading }) => {
    return (
        <div className="prediction-result">
            <h2>Predicted Price</h2>
            {isLoading ? (
                <p>Calculating...</p>
            ) : price ? (
                <p className="price">Rs {Math.round(price * INR_TO_PKR).toLocaleString('en-US')}</p>
            ) : (
                <p>Submit the form to see the predicted price</p>
            )}
        </div>
    );
};

export default PredictionResult;