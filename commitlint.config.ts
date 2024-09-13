import type { UserConfig } from '@commitlint/types';

const Configuration: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'chore',
        'ci',
        'docs',
        'perf',
        'refactor',
        'revert',
        'style',
        'test',
        'build',
      ],
    ],
    'header-max-length': [2, 'always', 100],
    'type-empty': [2, 'never'],
    'subject-empty': [2, 'never'],
    'subject-case': [2, 'always', ['sentence-case', 'lower-case']],
    'scope-case': [2, 'always', ['upper-case', 'lower-case']],
    'scope-empty': [0, 'never'], // Set to 0 to make it optional
  },
  parserPreset: {
    parserOpts: {
      headerPattern: /^(?:\[(\w+-\d+)\] - )?(\w+)(?: \(([^)]+)\))?: (.+)$/,
      headerCorrespondence: ['ticket', 'type', 'scope', 'subject'],
    },
  },
};

module.exports = Configuration;
