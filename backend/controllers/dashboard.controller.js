const dashboardService = require('../services/dashboard.service');

exports.getDashboardData = (req, res) => {
  const result = dashboardService.getDashboardData(req.query);
  res.json(result);
};
