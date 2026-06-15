const mongoose = require('mongoose');

const TestCaseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, default: 'Functional' },
    priority: { type: Number, default: 3 },
    lastStatus: {
        type: String,
        enum: ['passed', 'failed', 'flaky', 'blocked'],
        default: 'failed',
    },
    runCount: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('TestCase', TestCaseSchema);
