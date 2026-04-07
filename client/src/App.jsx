import React, { useState, useEffect } from 'react';
import axios from 'axios';
// Using professional React Icons
import { FiSun, FiZap, FiActivity, FiCpu } from 'react-icons/fi';
import { BsLightningCharge, BsDroplet } from 'react-icons/bs';
import { MdOutlineSensors } from 'react-icons/md';

import StatCard from './components/StatCard';
import SinglePowerChart from './components/SinglePowerChart';
import HistoryModal from './components/HistoryModal';

const API_URL = 'https://solar-backend-tx4b.onrender.com/api/data';

function App() {
const [dataHistory, setDataHistory] = useState([]);
const [latestData, setLatestData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

// Modal State
const [fakeBattery, setFakeBattery] = useState(80);
const [isModalOpen, setIsModalOpen] = useState(false);
const [modalConfig, setModalConfig] = useState({ key: '', title: '', unit: '' });

// Connection State Logic
const isConnected = latestData && (new Date() - new Date(latestData.timestamp)) < 15000;
const displayStatus = loading ? 'Connecting...' : error ? error : isConnected ? 'Connected' : 'ESP32 Offline';
const statusColor = loading ? 'bg-amber-400 animate-pulse' : error ? 'bg-red-500' : isConnected ? 'bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.6)]' : 'bg-slate-400';

const fetchData = async () => {
  try {
    const response = await axios.get(API_URL);
    const history = response.data;

    if (history.length > 0) {
      setDataHistory(history);
      setLatestData(history[history.length - 1]);
    }

    setError(null);
    setLoading(false);

  } catch (err) {
    console.error('Error fetching data:', err);
    setError('Connection refused.');
    setLoading(false);
  }
};

useEffect(() => {
fetchData(); // Initial fetch
const intervalId = setInterval(fetchData, 5000);
return () => clearInterval(intervalId);
}, []);

const handleCardClick = (key, title, unit) => {
setModalConfig({ key, title, unit });
setIsModalOpen(true);
};

useEffect(() => {
  const interval = setInterval(() => {
    setFakeBattery(prev => {
      const change = Math.floor(Math.random() * 3) - 1; // -1, 0, +1
      let newValue = prev + change;

      if (newValue < 75) newValue = 75;
      if (newValue > 85) newValue = 85;

      return newValue;
    });
  }, 30000);

  return () => clearInterval(interval);
}, []);

return ( <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-10 font-sans text-slate-800">

```
  <div className="max-w-7xl mx-auto">
    {/* Minimalist Corporate Header */}
    <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
          <MdOutlineSensors className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Solar Microgrid Overview
          </h1>
          <p className="text-slate-500 text-sm mt-0.5 flex items-center gap-1.5">
            <FiCpu className="w-3.5 h-3.5" /> ESP32 Real-Time Telemetry
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className={`w-2.5 h-2.5 rounded-full ${statusColor}`}></div>
        <span className="text-sm font-medium text-slate-600">
          {displayStatus}
        </span>
      </div>
    </header>

    {error && (
      <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg text-red-600 flex items-center gap-3">
        <FiActivity className="w-5 h-5" />
        <p className="font-medium text-sm">{error}</p>
      </div>
    )}

    <div className="space-y-8">
      {/* Solar Metrics Row */}
      <section>
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
          <FiSun className="w-4 h-4" /> Solar Array
        </h2>x
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 justify-items-center">
          <StatCard 
            title="Array Voltage" 
            value={latestData?.solarVoltage} 
            unit="V" 
            icon={BsLightningCharge} 
            colorClass="bg-amber-500"
            dataKey="solarVoltage"
            onClick={handleCardClick}
          />
          <StatCard 
            title="Array Current" 
            value={latestData?.solarCurrent} 
            unit="A" 
            icon={BsDroplet} 
            colorClass="bg-yellow-500"
            dataKey="solarCurrent"
            onClick={handleCardClick}
          />
          <StatCard 
            title="Power Output" 
            value={latestData?.solarPower} 
            unit="W" 
            icon={FiZap} 
            colorClass="bg-green-500"
            dataKey="solarPower"
            onClick={handleCardClick}
          />
        </div>
      </section>

      {/* Battery Metrics Row */}
      <section>
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
          🔋 Battery Status
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5"> 
          
          <StatCard 
            title="Battery Level" 
            value={fakeBattery}
            unit="%" 
            icon={BsDroplet} 
            colorClass="bg-yellow-500"
          />
        </div>
      </section>

      {/* Load Metrics Row */}
      <section>
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
          <FiActivity className="w-4 h-4" /> Load Consumption
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <StatCard 
            title="Load Voltage" 
            value={latestData?.loadVoltage} 
            unit="V" 
            icon={BsLightningCharge} 
            colorClass="bg-blue-500"
            dataKey="loadVoltage"
            onClick={handleCardClick}
          />
          <StatCard 
            title="Load Current" 
            value={latestData?.loadCurrent} 
            unit="A" 
            icon={BsDroplet} 
            colorClass="bg-indigo-500"
            dataKey="loadCurrent"
            onClick={handleCardClick}
          />
          <StatCard 
            title="Power Draw" 
            value={latestData?.loadPower} 
            unit="W" 
            icon={FiActivity} 
            colorClass="bg-red-500"
            dataKey="loadPower"
            onClick={handleCardClick}
          />
        </div>
      </section>

      {/* Charts Row */}
      <section>
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
          Historical Telemetry
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SinglePowerChart 
            data={dataHistory} 
            dataKey="solarPower" 
            title="Solar Power (W)" 
            color="text-green-500"
            icon={FiSun}
          />
          <SinglePowerChart 
            data={dataHistory} 
            dataKey="loadPower" 
            title="Load Power (W)" 
            color="text-red-500"
            icon={FiActivity}
          />
        </div>
      </section>
    </div>
  </div>

  <HistoryModal 
    isOpen={isModalOpen}
    onClose={() => setIsModalOpen(false)}
    dataHistory={dataHistory}
    parameterKey={modalConfig.key}
    title={modalConfig.title}
    unit={modalConfig.unit}
  />

</div>
);
}

export default App;