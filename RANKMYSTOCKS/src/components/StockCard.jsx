// src/components/StockCard.js
import React from 'react';

// A helper function to determine the color for price change
const getChangeColor = (change) => {
  if (change > 0) return 'positive';
  if (change < 0) return 'negative';
  return 'neutral';
};

function StockCard({ stock }) {
  if (!stock) {
    return <div>Loading stock data...</div>;
  }

  const changeColor = getChangeColor(stock.change);

  return (
    <div className="stock-card">
      <div className="card-header">
        <h2>{stock.name} ({stock.ticker})</h2>
      </div>
      <div className="card-body">
        <p className="price">${stock.price.toFixed(2)}</p>
        <p className={`change ${changeColor}`}>
          {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
        </p>
        <div className="stock-details">
          <p><strong>Market Cap:</strong> {stock.marketCap}</p>
          <p><strong>Volume:</strong> {stock.volume}</p>
          <p><strong>P/E Ratio:</strong> {stock.peRatio}</p>
        </div>
      </div>
    </div>
  );
}

export default StockCard;