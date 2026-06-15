const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const testsRouter = require('./routes/tests');
const analyticsRouter = require('./routes/analytics');

const app = express();
app.use(cors());
app.use(express.json());

const mongoUri =
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/qa_tester_nexus';

mongoose
    .connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB connection failed', err));

app.use('/api/tests', testsRouter);
app.use('/api/results', require('./routes/results'));
app.use('/api/analytics', analyticsRouter);

app.get('/api/health', (req, res) =>
    res.json({ status: 'ok', service: 'QA Tester Nexus API' }),
);

const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`QA Tester Nexus backend running on http://localhost:${port}`);
});
