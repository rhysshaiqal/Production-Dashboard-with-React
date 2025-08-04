const axios = require('axios');

const API_URL = 'http://localhost:5000/api';
let token = '';

async function testAPI() {
  try {
    // Step 1: Login
    console.log('Testing login...');
    const loginResponse = await axios.post(`${API_URL}/auth/test-login`);
    token = loginResponse.data.token;
    console.log('Login successful, token:', token);

    // Step 2: Test facilities endpoint
    console.log('\nTesting facilities endpoint...');
    const facilitiesResponse = await axios.get(`${API_URL}/facilities`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Facilities data:', JSON.stringify(facilitiesResponse.data, null, 2));

    // Step 3: Test dashboard summary
    console.log('\nTesting dashboard summary...');
    const dashboardResponse = await axios.get(`${API_URL}/dashboard/summary`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Dashboard summary:', JSON.stringify(dashboardResponse.data, null, 2));

    console.log('\nAll tests completed successfully!');
  } catch (error) {
    console.error('API Test Error:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
  }
}

testAPI(); 