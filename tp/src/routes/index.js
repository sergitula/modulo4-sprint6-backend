const express = require('express');
const router = express.Router();
const movieRouter = require('./movieRouter');
const authRouter = require('./authRouter');
const profileRouter = require('./profileRouter');

router.use('/movies', movieRouter);
router.use('/auth', authRouter);
router.use('/profiles', profileRouter);

module.exports = router;