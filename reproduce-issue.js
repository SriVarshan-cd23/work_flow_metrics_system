const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function reproduce() {
  try {
    // 1. Register a new manager
    console.log('Registering manager...');
    const regRes = await axios.post(`${API_URL}/auth/register`, {
      name: 'Test Manager',
      email: `manager_${Date.now()}@test.com`,
      password: 'password123',
      role: 'manager'
    });
    console.log('Manager registered.');

    // 2. Login
    console.log('Logging in...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: regRes.data.data.email,
      password: 'password123'
    });
    const token = loginRes.data.token;
    console.log('Logged in.');

    const authHeader = { headers: { Authorization: `Bearer ${token}` } };

    // 3. Create a task
    console.log('Creating task...');
    const taskRes = await axios.post(`${API_URL}/tasks`, {
      title: 'Reproduction Task',
      description: 'Testing manager status switch',
      priority: 'high'
    }, authHeader);
    const taskId = taskRes.data.data.id;
    console.log(`Task created with ID: ${taskId}`);

    // 4. Try to switch status to in_progress
    console.log('Switching status to in_progress...');
    const statusRes1 = await axios.patch(`${API_URL}/tasks/${taskId}/status`, {
      status: 'in_progress'
    }, authHeader);
    console.log('Status updated to in_progress:', statusRes1.data.success);

    // 5. Try to switch status to completed
    console.log('Switching status to completed...');
    const statusRes2 = await axios.patch(`${API_URL}/tasks/${taskId}/status`, {
      status: 'completed'
    }, authHeader);
    console.log('Status updated to completed:', statusRes2.data.success);

  } catch (err) {
    console.error('Error during reproduction:');
    if (err.response) {
      console.error('Status:', err.response.status);
      console.error('Data:', JSON.stringify(err.response.data, null, 2));
    } else {
      console.error(err.message);
    }
  }
}

reproduce();
