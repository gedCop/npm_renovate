const { greet } = require('./index');

test('greets with capitalized name', () => {
  expect(greet('world')).toBe('Hello, World!');
});
