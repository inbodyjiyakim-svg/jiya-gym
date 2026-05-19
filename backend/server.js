const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

const BASE_URL = 'https://apiind.lookinbody.com';
const HEADERS = {
  Account: 'indiademo',
  'API-KEY': 'xQ5QOBREab2fXhwPsLAXs8b6ivnVF53giDFy+uqesJE=',
  'Content-Type': 'application/json',
};

app.post('/api/user', async (req, res) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/user/GetUser`,
      { usertoken: req.body.usertoken },
      { headers: HEADERS }
    );
    // API returns array — send first element
    const data = Array.isArray(response.data) ? response.data[0] : response.data;
    res.json(data);
  } catch (err) {
    console.error('GetUser error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/datetimes', async (req, res) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/inbody/GetDateTimes`,
      { usertoken: req.body.usertoken },
      { headers: HEADERS }
    );
    // Filter out empty strings
    const datetimes = (response.data || []).filter(d => d && d.trim());
    res.json(datetimes);
  } catch (err) {
    console.error('GetDateTimes error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/measurements', async (req, res) => {
  try {
    const { usertoken, datetimes } = req.body;
    if (!datetimes || datetimes.length === 0) return res.json([]);

    // Call GetInBodyData once per datetime
    const results = await Promise.all(
      datetimes.map(dt =>
        axios.post(
          `${BASE_URL}/inbody/GetInBodyData`,
          { usertoken, datetimes: dt },
          { headers: HEADERS }
        ).then(r => r.data).catch(() => null)
      )
    );

    res.json(results.filter(Boolean));
  } catch (err) {
    console.error('GetInBodyData error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Jiya Gym backend running on port ${PORT}`));
