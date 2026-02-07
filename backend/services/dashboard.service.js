const data = require('../data/mockData');

exports.getDashboardData = (filters = {}) => {
  let result = [...data];

  const { category, search, minValue, maxValue } = filters;

  if (category) {
    result = result.filter(item => item.category === category);
  }

  if (search) {
    result = result.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (minValue) {
    result = result.filter(item => item.value >= Number(minValue));
  }

  if (maxValue) {
    result = result.filter(item => item.value <= Number(maxValue));
  }

  return {
    total: result.length,
    items: result,
  };
};
 