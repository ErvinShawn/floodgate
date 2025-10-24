import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import './Records.css';

const Records = () => {
  const predictedData = [
    { month: 'Jan', level: 400 },
    { month: 'Feb', level: 420 },
    { month: 'Mar', level: 380 },
    { month: 'Apr', level: 460 },
    { month: 'May', level: 500 },
  ];

  const actualData = [
    { month: 'Jan', level: 380 },
    { month: 'Feb', level: 410 },
    { month: 'Mar', level: 395 },
    { month: 'Apr', level: 480 },
    { month: 'May', level: 470 },
  ];

  return (
    <div className="records-page">
      <h1>Forecast Records</h1>
      <div className="charts-container">
        {/* Predicted Data Chart */}
        <div className="chart-card">
          <h2>Predicted Levels</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={predictedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="level" stroke="#8884d8" activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Actual Data Chart */}
        <div className="chart-card">
          <h2>Actual Levels</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={actualData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="level" stroke="#82ca9d" activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Records;
