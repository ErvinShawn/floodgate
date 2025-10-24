import React, { useState } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    ReferenceDot
} from 'recharts';
import './Home.css';

const Home = () => {
    const [mode, setMode] = useState('business'); // or 'stocks'
    const [stockName, setStockName] = useState('');
    const [forecastMsg, setForecastMsg] = useState('Balance');
    const [predictedValue, setPredictedValue] = useState('—');
    const [aiInsight, setAiInsight] = useState('Awaiting data...');
    const [chartData, setChartData] = useState([
        { month: 'May', value: 420 },
        { month: 'Jun', value: 460 },
        { month: 'Jul', value: 490 },
        { month: 'Aug', value: 510 },
        { month: 'Sep', value: 540 },
    ]);

    // Simulate forecast (will be replaced by backend call)
    const handlePredict = () => {
        const randomPred = Math.floor(500 + Math.random() * 100);

        setPredictedValue(randomPred);
        setForecastMsg(
            randomPred > 550 ? 'Flood' : randomPred < 480 ? 'Famine' : 'Balance'
        );
        setAiInsight(
            randomPred > 550
                ? 'High activity ahead — proceed cautiously.'
                : randomPred < 480
                    ? 'Low performance expected — conserve resources.'
                    : 'Stable trend — steady growth anticipated.'
        );

        // Append predicted point
        setChartData((prev) => [
            ...prev,
            { month: 'Oct (Pred)', value: randomPred, predicted: true }
        ]);
    };

    // Mock file upload (CSV)
    const handleCSVUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // later you’ll parse CSV and send to backend
            setAiInsight(`Uploaded file: ${file.name}. Ready for prediction.`);
        }
    };

    return (
        <div className="home-container">
            <h1>Forecast Dashboard</h1>

            {/* Mode Switch */}
            <div className="mode-switch">
                <button
                    className={mode === 'business' ? 'active' : ''}
                    onClick={() => setMode('business')}
                >
                    Business Forecast
                </button>
                <button
                    className={mode === 'stocks' ? 'active' : ''}
                    onClick={() => setMode('stocks')}
                >
                    Stock Forecast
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
                <button className="predict-btn" onClick={handlePredict}>
                    Run Prediction
                </button>
            </div>

            {/* Forecast Summary */}
            <div className="forecast-summary">
                <div className={`forecast-card ${forecastMsg.toLowerCase()}`}>
                    <h3>Forecast</h3>
                    <p>{forecastMsg}</p>
                </div>

                <div className="forecast-card">
                    <h3>Predicted Next-Month Value</h3>
                    <p>{predictedValue}</p>
                </div>

                <div className="forecast-card">
                    <h3>AI Insight</h3>
                    <p>{aiInsight}</p>
                </div>
            </div>

            {/* Trend Chart */}
            <div className="chart-container">
                <h2>Trend Overview</h2>

                <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />

                        {/* Actual Line (all except predicted point) */}
                        <Line
                            type="monotone"
                            data={chartData.slice(0, chartData.length - 1)}
                            dataKey="value"
                            stroke="#2563EB"
                            strokeWidth={3}
                            dot={{ r: 5 }}
                            activeDot={{ r: 7 }}
                            name="Actual"
                        />

                        {/* Predicted Segment (last point) */}
                        <Line
                            type="monotone"
                            data={chartData.slice(chartData.length - 2)}
                            dataKey="value"
                            stroke="#F59E0B"
                            strokeWidth={3}
                            strokeDasharray="5 5"
                            dot={{ r: 8, fill: '#F59E0B' }}
                            name="Predicted"
                        />

                        {/* Optional: highlight last predicted point with a label */}
                        {chartData[chartData.length - 1].predicted && (
                            <ReferenceDot
                                x={chartData[chartData.length - 1].month}
                                y={chartData[chartData.length - 1].value}
                                r={6}
                                fill="#F59E0B"
                                label="Forecast"
                            />
                        )}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Home;
