import React, { useState } from 'react';


const StockComparison = () => {
  const [selectedStock, setSelectedStock] = useState(null);

  // Sample stock data
  const stockPair = {
    stock1: {
      symbol: "AAPL",
      name: 'Apple Inc.',
      price: 189.84,
      change: 2.15,
      changePercent: 1.15,
      volume: '48.2M',
      marketCap: '$2.98T',
      peRatio: '31.2',
      dividend: '0.96%',
      yearHigh: '$199.62',
      yearLow: '$164.08',
      description: 'Leading technology company focused on consumer electronics, software, and digital services including iPhone, iPad, Mac, and App Store.'
    },
    stock2: {
      symbol: 'MSFT',
      name: 'Microsoft Corporation',
      price: 415.26,
      change: -1.84,
      changePercent: -0.44,
      volume: '22.1M',
      marketCap: '$3.09T',
      peRatio: '35.8',
      dividend: '0.68%',
      yearHigh: '$468.35',
      yearLow: '$309.45',
      description: 'Global technology company providing software, cloud computing, and productivity solutions including Windows, Office, and Azure.'
    }
  };

  const handleStockSelect = (stock) => {
    setSelectedStock(stock);
  };

  const resetChoice = () => {
    setSelectedStock(null);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      padding: '24px',
      fontFamily: 'Arial, sans-serif'
    },
    maxWidth: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '32px'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '16px'
    },
    subtitle: {
      fontSize: '1.25rem',
      color: '#6b7280'
    },
    selectedMessage: {
      marginTop: '16px',
      padding: '16px',
      backgroundColor: '#dcfce7',
      borderRadius: '8px',
      display: 'inline-block'
    },
    selectedText: {
      color: '#166534',
      fontWeight: '600'
    },
    cardsContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'stretch',
      gap: '24px',
      marginBottom: '32px'
    },
    stockCard: {
      width: '45%',
      padding: '24px',
      borderRadius: '12px',
      border: '2px solid #d1d5db',
      backgroundColor: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    },
    stockCardSelected: {
      border: '2px solid #3b82f6',
      backgroundColor: '#eff6ff',
      transform: 'scale(1.02)',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)'
    },
    stockCardHover: {
      border: '2px solid #93c5fd',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
    },
    winnerBadge: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '16px'
    },
    winnerIcon: {
      backgroundColor: '#3b82f6',
      color: 'white',
      borderRadius: '50%',
      padding: '8px',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px'
    },
    stockHeader: {
      textAlign: 'center',
      marginBottom: '24px'
    },
    symbol: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '8px'
    },
    companyName: {
      fontSize: '1.125rem',
      color: '#6b7280',
      marginBottom: '16px'
    },
    price: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '8px'
    },
    change: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.125rem',
      fontWeight: '600'
    },
    changePositive: {
      color: '#059669'
    },
    changeNegative: {
      color: '#dc2626'
    },
    description: {
      marginBottom: '24px',
      textAlign: 'center'
    },
    descriptionText: {
      color: '#374151',
      fontSize: '0.875rem',
      lineHeight: '1.5'
    },
    metrics: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    metric: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: '8px',
      paddingBottom: '8px',
      borderBottom: '1px solid #e5e7eb'
    },
    metricLabel: {
      display: 'flex',
      alignItems: 'center',
      color: '#6b7280',
      fontWeight: '500'
    },
    metricValue: {
      fontWeight: '600',
      color: '#1f2937'
    },
    vsContainer: {
      width: '10%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    vsCircle: {
      backgroundColor: 'white',
      borderRadius: '50%',
      width: '64px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      border: '2px solid #e5e7eb'
    },
    vsText: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#374151'
    },
    buttonContainer: {
      textAlign: 'center'
    },
    button: {
      backgroundColor: '#3b82f6',
      color: 'white',
      padding: '12px 32px',
      borderRadius: '8px',
      fontWeight: '600',
      fontSize: '1.125rem',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease'
    },
    buttonHover: {
      backgroundColor: '#2563eb'
    },
    instruction: {
      textAlign: 'center',
      color: '#6b7280',
      fontSize: '1.125rem'
    }
  };

  const StockCard = ({ stock, isSelected, onSelect }) => {
    const isPositive = stock.change > 0;
    const [isHovered, setIsHovered] = useState(false);
    
    const cardStyle = {
      ...styles.stockCard,
      ...(isSelected ? styles.stockCardSelected : {}),
      ...(isHovered && !isSelected ? styles.stockCardHover : {})
    };

    return (
      <div 
        style={cardStyle}
        onClick={() => onSelect(stock)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {isSelected && (
          <div style={styles.winnerBadge}>
            <div style={styles.winnerIcon}>
              🏆
            </div>
          </div>
        )}

        {/* Header */}
        <div style={styles.stockHeader}>
          <h2 style={styles.symbol}>{stock.symbol}</h2>
          <h3 style={styles.companyName}>{stock.name}</h3>
          
          {/* Price */}
          <div style={styles.price}>${stock.price}</div>
          
          {/* Change */}
          <div style={{
            ...styles.change,
            ...(isPositive ? styles.changePositive : styles.changeNegative)
          }}>
            <span style={{ marginRight: '8px', fontSize: '20px' }}>
              {isPositive ? '📈' : '📉'}
            </span>
            <span>{isPositive ? '+' : ''}{stock.change} ({isPositive ? '+' : ''}{stock.changePercent}%)</span>
          </div>
        </div>

        {/* Description */}
        <div style={styles.description}>
          <p style={styles.descriptionText}>{stock.description}</p>
        </div>

        {/* Key Metrics */}
        <div style={styles.metrics}>
          <div style={styles.metric}>
            <div style={styles.metricLabel}>
              <span style={{ marginRight: '8px' }}>📊</span>
              <span>Volume</span>
            </div>
            <span style={styles.metricValue}>{stock.volume}</span>
          </div>

          <div style={styles.metric}>
            <div style={styles.metricLabel}>
              <span style={{ marginRight: '8px' }}>💰</span>
              <span>Market Cap</span>
            </div>
            <span style={styles.metricValue}>{stock.marketCap}</span>
          </div>

          <div style={styles.metric}>
            <div style={styles.metricLabel}>
              <span style={{ marginRight: '8px' }}>👥</span>
              <span>P/E Ratio</span>
            </div>
            <span style={styles.metricValue}>{stock.peRatio}</span>
          </div>

          <div style={styles.metric}>
            <div style={styles.metricLabel}>
              <span style={{ marginRight: '8px' }}>💵</span>
              <span>Dividend Yield</span>
            </div>
            <span style={styles.metricValue}>{stock.dividend}</span>
          </div>

          <div style={styles.metric}>
            <div style={styles.metricLabel}>
              <span style={{ marginRight: '8px' }}>⬆️</span>
              <span>52W High</span>
            </div>
            <span style={styles.metricValue}>{stock.yearHigh}</span>
          </div>

          <div style={{ ...styles.metric, borderBottom: 'none' }}>
            <div style={styles.metricLabel}>
              <span style={{ marginRight: '8px' }}>⬇️</span>
              <span>52W Low</span>
            </div>
            <span style={styles.metricValue}>{stock.yearLow}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>📈 Stock Battle</h1>
          <p style={styles.subtitle}>Choose your preferred investment</p>
          {selectedStock && (
            <div style={styles.selectedMessage}>
              <p style={styles.selectedText}>
                ✅ You selected: {selectedStock.symbol} - {selectedStock.name}
              </p>
            </div>
          )}
        </div>

        {/* Stock Cards Container */}
        <div style={styles.cardsContainer}>
          {/* Left Stock - 45% width */}
          <StockCard 
            stock={stockPair.stock1} 
            isSelected={selectedStock === stockPair.stock1}
            onSelect={handleStockSelect}
          />

          {/* VS Divider - 10% width */}
          <div style={styles.vsContainer}>
            <div style={styles.vsCircle}>
              <span style={styles.vsText}>VS</span>
            </div>
          </div>

          {/* Right Stock - 45% width */}
          <StockCard 
            stock={stockPair.stock2} 
            isSelected={selectedStock === stockPair.stock2}
            onSelect={handleStockSelect}
          />
        </div>

        {/* Action Button */}
        {selectedStock && (
          <div style={styles.buttonContainer}>
            <button
              style={styles.button}
              onClick={resetChoice}
              onMouseEnter={(e) => e.target.style.backgroundColor = styles.buttonHover.backgroundColor}
              onMouseLeave={(e) => e.target.style.backgroundColor = styles.button.backgroundColor}
            >
              🔄 Reset Choice
            </button>
          </div>
        )}

        {/* Instruction */}
        {!selectedStock && (
          <div style={styles.instruction}>
            <p>👆 Click on a stock card to make your selection</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StockComparison;