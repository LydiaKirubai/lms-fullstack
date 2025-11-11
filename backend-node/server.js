const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Importing KMS routes
const kmsRoutes = require('./src/routes/kms');
app.use('/api/kms', kmsRoutes);

app.get('/', (req, res) => res.send('LMS Node backend is running...'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
