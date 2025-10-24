import React, { useState } from 'react';
import './Omen.css';

const Omen = () => {
  const [mode, setMode] = useState('business'); // business or stocks
  const [stockName, setStockName] = useState('');
  const [userDescription, setUserDescription] = useState('');
  const [aiResponse, setAiResponse] = useState('Provide input and run the omen to get insights...');
  const [uploadedFile, setUploadedFile] = useState(null);

  // Mock AI call (replace with Gemini API call)
  const handleRunOmen = async () => {
    // This would be replaced with an actual API call to Gemini
    let responseText = `Analyzing latest trends for ${
      mode === 'stocks' ? stockName : uploadedFile?.name || 'your business data'
    }...\n\nUser note: "${userDescription}"\n\n`;

    const randomInsights = [
      'Positive trends observed — consider expanding.',
      'Caution: Market indicators show potential slowdown.',
      'Balanced scenario — steady growth expected.',
      'High volatility — maintain liquidity and monitor news closely.'
    ];
    responseText += randomInsights[Math.floor(Math.random() * randomInsights.length)];

    setAiResponse(responseText);
  };

  // Handle file upload
  const handleCSVUpload = (e) => {
    const file = e.target.files[0];
    if (file) setUploadedFile(file);
  };

  return (
    <div className="omen-container">
      <h1>Omens Dashboard</h1>

      {/* Mode Switch */}
      <div className="mode-switch">
        <button
          className={mode === 'business' ? 'active' : ''}
          onClick={() => setMode('business')}
        >
          Business
        </button>
        <button
          className={mode === 'stocks' ? 'active' : ''}
          onClick={() => setMode('stocks')}
        >
          Stocks
        </button>
      </div>

      {/* Input Section */}
      <div className="input-section">
        {mode === 'business' ? (
          <>
            <label>Upload Sales CSV:</label>
            <input type="file" accept=".csv" onChange={handleCSVUpload} />
          </>
        ) : (
          <>
            <label>Enter Stock Symbol:</label>
            <input
              type="text"
              placeholder="e.g. AAPL"
              value={stockName}
              onChange={(e) => setStockName(e.target.value)}
            />
          </>
        )}

        <label>Add Description / Notes:</label>
        <input
          type="text"
          placeholder="Describe context, concerns, or queries..."
          value={userDescription}
          onChange={(e) => setUserDescription(e.target.value)}
        />

        <button className="predict-btn" onClick={handleRunOmen}>
          Run Omens
        </button>
      </div>

      {/* AI Response */}
      <div className="forecast-summary">
        <div className="forecast-card omens-response">
          <h3>AI Insight</h3>
          <p>{aiResponse}</p>
        </div>
      </div>
    </div>
  );
};

export default Omen;
