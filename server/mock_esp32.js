async function sendMockData() {
  for(let i=0; i<15; i++) {
    const data = {
      solarVoltage: 24.5 + (Math.random() * 2 - 1),
      solarCurrent: 8.2 + (Math.random() * 0.5 - 0.25),
      loadVoltage: 12.0 + (Math.random() * 1 - 0.5),
      loadCurrent: 4.5 + (Math.random() * 0.4 - 0.2)
    };
    data.solarPower = data.solarVoltage * data.solarCurrent;
    data.loadPower = data.loadVoltage * data.loadCurrent;

    try {
      const res = await fetch('http://localhost:5000/api/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      console.log(`Sent data point ${i+1}, status: ${res.status}`);
    } catch(e) {
      console.error(e.message);
    }
    
    // Wait 2 seconds
    await new Promise(r => setTimeout(r, 2000));
  }
}

sendMockData();
