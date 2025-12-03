import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { navData, trailingReturns, calculateDrawdown } from '../data/portfolioData';
import '../styles/Portfolio.css';

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('equity');

  // Format chart data
  const chartData = navData.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    Focused: item.focused,
    'NIFTY50': item.nifty50
  }));

  const drawdownData = calculateDrawdown().map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    Focused: item.focused,
    'NIFTY50': item.nifty50
  }));

  return (
    <div className="portfolio-container">
      <div className="portfolio-header">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <span className="active">Portfolio</span>
        </div>
        <h1>Portfolio</h1>
      </div>

      <div className="tabs">
        <button 
          className={activeTab === 'equity' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('equity')}
        >
          Portfolio
        </button>
        <button 
          className={activeTab === 'experimentals' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('experimentals')}
        >
          Experimentals
        </button>
        <button 
          className={activeTab === 'stock-archives' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('stock-archives')}
        >
          Stock Archives
        </button>
        <button 
          className={activeTab === 'refer' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('refer')}
        >
          Refer a friend
        </button>
      </div>

      <div className="content-section">
        {activeTab === 'equity' ? (
          <>
            <h2>Trailing Returns</h2>
            <div className="returns-table-container">
              <table className="returns-table">
                <thead>
                  <tr>
                    <th>NAME</th>
                    <th>7D</th>
                    <th>1M</th>
                    <th>3M</th>
                    <th>6M</th>
                    <th>1Y</th>
                    <th>3Y</th>
                    <th>5Y</th>
                    <th>7Y</th>
                    <th>10Y</th>
                    <th>15Y</th>
                    <th>DD</th>
                    <th>MAXDD</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="name-cell">Focused</td>
                    <td>{trailingReturns.focused['7D']}</td>
                    <td>{trailingReturns.focused['1M']}</td>
                    <td>{trailingReturns.focused['3M']}</td>
                    <td>{trailingReturns.focused['6M']}</td>
                    <td>{trailingReturns.focused['1Y']}</td>
                    <td>{trailingReturns.focused['3Y']}</td>
                    <td>{trailingReturns.focused['5Y']}</td>
                    <td>{trailingReturns.focused['7Y']}</td>
                    <td>{trailingReturns.focused['10Y']}</td>
                    <td>{trailingReturns.focused['15Y']}</td>
                    <td>{trailingReturns.focused['CAGR']}</td>
                    <td>{trailingReturns.focused['MAXDD']}</td>
                  </tr>
                  <tr>
                    <td className="name-cell">NIFTY50</td>
                    <td>{trailingReturns.nifty50['7D']}</td>
                    <td>{trailingReturns.nifty50['1M']}</td>
                    <td>{trailingReturns.nifty50['3M']}</td>
                    <td>{trailingReturns.nifty50['6M']}</td>
                    <td>{trailingReturns.nifty50['1Y']}</td>
                    <td>{trailingReturns.nifty50['3Y']}</td>
                    <td>{trailingReturns.nifty50['5Y']}</td>
                    <td>{trailingReturns.nifty50['7Y']}</td>
                    <td>{trailingReturns.nifty50['10Y']}</td>
                    <td>{trailingReturns.nifty50['15Y']}</td>
                    <td>{trailingReturns.nifty50['CAGR']}</td>
                    <td>{trailingReturns.nifty50['MAXDD']}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="note">
              <p>Note: Live since 2017-01-01</p>
              <p>NAV as above is after all expenses</p>
            </div>

            <div className="charts-section">
              <h2>Equity curve</h2>
              <p className="chart-subtitle">From date: 2017-01-01, To date: 2024-04-24</p>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: 12 }}
                      interval={Math.floor(chartData.length / 10)}
                    />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="Focused" 
                      stroke="#4ade80" 
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="NIFTY50" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <h2 style={{ marginTop: '3rem' }}>Drawdown Chart</h2>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={drawdownData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: 12 }}
                      interval={Math.floor(drawdownData.length / 10)}
                    />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="Focused" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      dot={false}
                      fill="#ef4444"
                      fillOpacity={0.3}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="NIFTY50" 
                      stroke="#f97316" 
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        ) : (
          <div className="no-data">
            <h2>No Data Available</h2>
            <p>There is currently no data available for this section.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;

