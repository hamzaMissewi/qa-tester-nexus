const express = require('express');
const router = express.Router();
const RunResult = require('../models/RunResult');

router.get('/', async (req, res) => {
    try {
        const results = await RunResult.find()
            .sort({ executedAt: -1 })
            .limit(20);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load run results' });
    }
});

router.post('/', async (req, res) => {
    try {
        const result = new RunResult(req.body);
        await result.save();
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create run result' });
    }
});

module.exports = router;
