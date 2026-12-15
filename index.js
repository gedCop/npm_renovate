const _ = require('lodash');

function greet(name) {
  return `Hello, ${_.capitalize(name)}!`;
}

module.exports = { greet };
