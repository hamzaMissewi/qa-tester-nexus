const express = require('express');
const router = express.Router();
const TestCase = require('../models/TestCase');

router.get('/summary', async (req, res) => {
    try {
        const total = await TestCase.countDocuments();
        const passed = await TestCase.countDocuments({ lastStatus: 'passed' });
        const failed = await TestCase.countDocuments({ lastStatus: 'failed' });
        const flaky = await TestCase.countDocuments({ lastStatus: 'flaky' });

        res.json({
            total,
            passed,
            failed,
            flaky,
            passRate: total ? Math.round((passed / total) * 100) : 0,
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to load analytics summary' });
    }
});

module.exports = router;
