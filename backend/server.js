const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data');

const app = express();
const PORT = process.env.PORT || 4000;
const FLASK_API_URL = 'http://127.0.0.1:5000/predict';

// Middleware
app.use(cors());
app.use(express.json());

// Set up base directories
const BASE_DIR = path.join(__dirname, '..');
const OUTPUTS_DIR = path.join(BASE_DIR, 'outputs');

// Serve static files (outputs from Python)
app.use('/outputs', express.static(OUTPUTS_DIR));

// Configure Multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, 'uploads/'));
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname); // Will be made unique by Flask app
    }
});
const upload = multer({ storage: storage });

// Routes
app.post('/api/upload', upload.single('mri_image'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
        // Forward image to Flask API
        const formData = new FormData();
        formData.append('image', fs.createReadStream(req.file.path));

        const flaskResponse = await axios.post(FLASK_API_URL, formData, {
            headers: {
                ...formData.getHeaders(),
            },
        });

        // The Flask API returns the result with paths to masks and heatmaps
        const result = flaskResponse.data;

        // Clean up the uploaded file here if you don't want to keep it, 
        // but Flask already saves a copy in uploads with a unique ID.
        // fs.unlinkSync(req.file.path); 

        res.json(result);

    } catch (error) {
        console.error("Error communicating with Flask API:", error.message);
        res.status(500).json({ error: 'Failed to process image' });
    }
});

app.listen(PORT, () => {
    console.log(`Node.js server running on port ${PORT}`);
});
