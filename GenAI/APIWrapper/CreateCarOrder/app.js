const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.post('/CreateOrder', async (req, res) => {
  // Transform incoming request
  const {userid,carid,brand,name, fromDate, endDate,duration,ordered } = req.body;
  const transformedBody = {
    userid: userid,
    carid: carid,
    brand: brand,
    name: name,
    from_date: fromDate,
    end_date: endDate,
    duration:  duration,
    ordered: ordered
  };
console.log(transformedBody)
  try {
    // Forward to backend
    const response = await axios.post('http://<CreateOrder API IP>/order-service/create-order', transformedBody);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Backend error', details: error.message });
  }
});

app.listen(3000, () => {
  console.log('Wrapper API running on port 3000');
});