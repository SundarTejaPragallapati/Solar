const express = require('express');
const router = express.Router();
const SensorData = require('../models/SensorData');

// POST /api/data
// Endpoint for ESP32 to send data
router.post('/', async (req, res) => {
  try {
    const {
      solarVoltage,
      solarCurrent,
      solarPower,
      loadVoltage,
      loadCurrent,
      loadPower
    } = req.body;

    const newData = new SensorData({
      solarVoltage,
      solarCurrent,
      solarPower,
      loadVoltage,
      loadCurrent,
      loadPower
    });

    await newData.save();
    res.status(201).json({ message: 'Data saved successfully' });
  } catch (error) {
    console.error('Error saving data:', error);
    res.status(500).json({ error: 'Server Error' });
  }
});

// GET /api/data
// Fetch the latest 20 readings for real-time dashboard and chart
router.get('/', async (req, res) => {
  try {
    const data = await SensorData.find()
      .sort({ timestamp: -1 })
      .limit(20);
    // Return data sorted by oldest first for charts, so we reverse it
    res.json(data.reverse());
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
