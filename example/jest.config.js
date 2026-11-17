//
//  jest.config.js
//  InfobipExpoExample
//
//  Copyright (c) 2016-2026 Infobip Limited
//  Licensed under the Apache License, Version 2.0
//

const path = require('path');
const reactPath = path.dirname(require.resolve('react/package.json'));

module.exports = {
  preset: 'jest-expo',
  // Jest needs the same single React instance that Expo's Metro resolver provides.
  moduleNameMapper: {
    '^react$': require.resolve('react'),
    '^react/(.*)$': `${reactPath}/$1`,
    // uuid's browser export is ESM; its Node entry works with Jest's CommonJS runtime.
    '^uuid$': require.resolve('uuid'),
  },
};
