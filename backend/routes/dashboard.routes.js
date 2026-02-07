const router = require('express').Router();
const controller = require('../controllers/dashboard.controller');

router.get('/dashboard', controller.getDashboardData);

module.exports = router;
