import './App.css';
import DynamicYield from './components/DynamicYield';
import VoiceAI from './components/VoiceAI';
import KitchenIoT from './components/KitchenIoT';

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1>McDonald's AI Automation</h1>
        <p>Interactive simulation of the real-world AI and robotics implementation case study.</p>
      </header>
      
      <main className="dashboard-grid">
        <div className="panel-wrapper">
          <DynamicYield />
        </div>
        
        <div className="panel-wrapper">
          <VoiceAI />
        </div>
        
        <div className="panel-wrapper iot-panel-wrapper">
          <KitchenIoT />
        </div>
      </main>
    </div>
  );
}

export default App;
