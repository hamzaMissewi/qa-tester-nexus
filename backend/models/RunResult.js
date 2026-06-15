const mongoose = require('mongoose');

const RunResultSchema = new mongoose.Schema({
  testCaseId: { type: mongoose.Schema.Types.ObjectId, ref: 'TestCase', required: true },
  status: { type: String, enum: ['passed', 'failed', 'flaky', 'blocked'], default: 'failed' },
  environment: { type: String, default: 'staging' },
  durationMs: { type: Number, default: 0 },
  notes: { type: String, default: '' },
  executedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RunResult', RunResultSchema);
