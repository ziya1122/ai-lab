import { useState, useEffect } from 'react';
import './KitchenIoT.css';

const KitchenIoT = () => {
  const [data, setData] = useState({ temp: 350, vibration: 0.2 });
  const [status, setStatus] = useState('NORMAL');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    let tick = 0;
    
    const interval = setInterval(() => {
      tick++;
      
      setData(prev => {
        // Normal fluctuation
        let newTemp = 350 + (Math.random() * 10 - 5);
        let newVib = 0.2 + (Math.random() * 0.2);

        // Force an anomaly every ~15 seconds to demonstrate
        if (tick % 15 === 0) {
          newTemp = 375 + Math.random() * 10;
          newVib = 0.85 + Math.random() * 0.1;
        }

        const isAnomaly = newTemp > 370 || newVib > 0.8;
        setStatus(isAnomaly ? 'WARNING' : 'NORMAL');

        setHistory(h => {
          const newHistory = [...h, { time: new Date().toLocaleTimeString(), temp: newTemp, isAnomaly }];
          if (newHistory.length > 5) newHistory.shift();
          return newHistory;
        });

        return { temp: newTemp, vibration: newVib };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const tempPercent = Math.min(100, Math.max(0, ((data.temp - 300) / 100) * 100));
  const vibPercent = Math.min(100, data.vibration * 100);

  return (
    <div className={`glass-panel iot-container ${status === 'WARNING' ? 'alert-active' : ''}`}>
      <div className="panel-header">
        <div className="panel-icon">🌡️</div>
        <div className="panel-title">
          <h2>Kitchen Equipment IoT</h2>
          <p>Predictive Maintenance (Fryer #2)</p>
        </div>
        <div className={`status-badge ${status.toLowerCase()}`}>
          {status}
        </div>
      </div>

      <div className="meters-grid">
        <div className="meter-card">
          <div className="meter-header">
            <span>Oil Temperature</span>
            <span className="value">{data.temp.toFixed(1)}°F</span>
          </div>
          <div className="progress-bg">
            <div 
              className={`progress-fill ${data.temp > 370 ? 'danger' : 'safe'}`} 
              style={{ width: `${tempPercent}%` }}
            ></div>
          </div>
          <div className="target-marker" style={{ left: '50%' }}></div>
          <div className="meter-label">Target: 350°F | Critical: 370°F</div>
        </div>

        <div className="meter-card">
          <div className="meter-header">
            <span>Machine Vibration</span>
            <span className="value">{data.vibration.toFixed(2)}G</span>
          </div>
          <div className="progress-bg">
            <div 
              className={`progress-fill ${data.vibration > 0.8 ? 'danger' : 'safe'}`} 
              style={{ width: `${vibPercent}%` }}
            ></div>
          </div>
          <div className="meter-label">Normal: &lt; 0.5G | Critical: 0.8G</div>
        </div>
      </div>

      {status === 'WARNING' && (
        <div className="action-alert">
          <strong>⚠️ AI ACTION PREDICTION:</strong> High probability of bearing failure detected. 
          Automatically scheduling preventative maintenance and dispatching repair bot.
        </div>
      )}

      <div className="iot-log">
        <div className="log-title">Recent Telemetry</div>
        {history.map((log, i) => (
          <div key={i} className={`log-entry ${log.isAnomaly ? 'log-error' : ''}`}>
            [{log.time}] Temp: {log.temp.toFixed(1)}°F - {log.isAnomaly ? 'ANOMALY' : 'OK'}
          </div>
        ))}
      </div>
    </div>
  );
};

export default KitchenIoT;
