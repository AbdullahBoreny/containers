module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(js|jsx)$': '@swc/jest',
  },
  // Make sure your test file is NOT hidden inside this array:
  testPathIgnorePatterns: [
    "/node_modules/"
  ],
};