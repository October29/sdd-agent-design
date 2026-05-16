const StyleDictionary = require('style-dictionary');

StyleDictionary.extend({
  source: ['openspec/tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'openspec/dist/',
      files: [{
        destination: 'variables.css',
        format: 'css/variables'
      }]
    }
  }
}).buildAllPlatforms();
