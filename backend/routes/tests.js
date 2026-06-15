const express = require('express');
const router = express.Router();
const TestCase = require('../models/TestCase');

router.get('/', async (req, res) => {
    try {
        const tests = await TestCase.find().sort({
            priority: 1,
            createdAt: -1,
        });
        res.json(tests);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load test cases' });
    }
});

router.post('/', async (req, res) => {
    try {
        const { title, category, priority, lastStatus, runCount } = req.body;
        const testCase = new TestCase({
            title,
            category,
            priority,
            lastStatus,
            runCount,
        });

        await testCase.save();
        res.status(201).json(testCase);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create test case' });
    }
});

module.exports = router;
