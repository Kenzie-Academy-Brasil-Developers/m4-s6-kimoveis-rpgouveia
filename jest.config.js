/*
 * For a detailed explanation regarding each configuration property and type check, visit:
 * https://jestjs.io/docs/configuration
 */

/** @type {import('jest').Config} */
module.exports = {
  coverageProvider: 'v8',
  transform: { '^.+\\.(t|j)sx?$': '@swc/jest' },
  testMatch: ['**/__tests__/integration/**/*.[jt]s?(x)'],
};
