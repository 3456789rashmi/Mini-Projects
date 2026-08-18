const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Mock Database array (Replace with Mongoose in production)
const waitlist = [];

app.post('/api/deploy', (req, res) => {
    const { email } = req.body;
    
    if (!email) {
        return res.status(400).json({ error: 'Email is required.' });
    }

    waitlist.push(email);
    console.log(`New agent deployment requested for: ${email}`);
    
    // Simulating API latency
    setTimeout(() => {
        res.status(200).json({ message: 'Deployment sequence initiated.' });
    }, 800);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Nodal AI Server routing on port ${PORT}`));