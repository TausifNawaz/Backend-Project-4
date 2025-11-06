// Import the Express module
const express = require('express');

// Create an Express application
const app = express();

// Define the port number
const PORT = 3000;

// Define a GET endpoint
app.get('/api/message', (req, res) => {
  res.json({
    message: 'Hello, this is a GET request handled by Express.js!',
    status: 'success'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
