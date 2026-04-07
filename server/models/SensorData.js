const mongoose = require('mongoose');

const sensorDataSchema = new mongoose.Schema({
  solarVoltage: { type: Number, required: true },
  solarCurrent: { type: Number, required: true },
  solarPower: { type: Number, required: true },
  loadVoltage: { type: Number, required: true },
  loadCurrent: { type: Number, required: true },
  loadPower: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SensorData', sensorDataSchema);
