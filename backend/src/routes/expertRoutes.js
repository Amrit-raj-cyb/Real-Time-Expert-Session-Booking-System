const express = require('express');
const router = express.Router();
const { getExperts, getExpertById } = require('../controllers/expertController');

/**
 * Expert Routes
 * GET /experts         — List all experts (with pagination, search, filter)
 * GET /experts/:id     — Get a single expert with slot availability
 */
router.get('/', getExperts);
router.get('/:id', getExpertById);

module.exports = router;
