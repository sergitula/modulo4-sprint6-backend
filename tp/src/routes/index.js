const express = require('express');
const router = express.Router();
const movieRouter = require('./movieRouter');
const authRouter = require('./authRouter');

router.use('/movies', movieRouter);
router.use('/auth', authRouter);

module.exports = router;