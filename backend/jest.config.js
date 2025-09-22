// backend/jest.config.js
module.exports = {
  rootDir: '.',                       // importante: raíz = carpeta backend
  testEnvironment: 'node',
  testMatch: ['<rootDir>/tests/**/*.test.js', '<rootDir>/tests/**/*.spec.js'],
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/../frontend/'],
  verbose: true
  // reporters opcionales si quieres el look con ✓:
  // reporters: ['default', ['jest-spec-reporter',{ spec: { displayDuration: true } }]]
};
