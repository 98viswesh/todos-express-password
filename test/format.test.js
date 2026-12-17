var test = require('node:test');
var assert = require('node:assert');
var truncateTitle = require('../lib/format').truncateTitle;

test('truncateTitle cuts a long title and appends an ellipsis', function() {
  assert.strictEqual(truncateTitle('Buy groceries', 3), 'Buy...');
});
