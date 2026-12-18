// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html

// glob 14 returns native paths. Karma compares them to slash-separated URLs.
function normalizeWindowsPaths(fileList) {
  const glob = fileList._glob.bind(fileList);
  fileList._glob = pattern => {
    const results = glob(pattern.replaceAll('\\', '/'));
    results.found = results.found.map(file => file.replaceAll('\\', '/'));
    return results;
  };
}
normalizeWindowsPaths.$inject = ['fileList'];

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: process.platform === 'win32' ? ['jasmine', 'windowsPaths'] : ['jasmine'],
    plugins: [
      { 'framework:windowsPaths': ['factory', normalizeWindowsPaths] },
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage'),
    ],
    client: {
      jasmine: {
        // you can add configuration options for Jasmine here
        // the possible options are listed at https://jasmine.github.io/api/edge/Configuration.html
        // for example, you can disable the random execution with `random: false`
        // or set a specific seed with `seed: 4321`
      },
      clearContext: false // leave Jasmine Spec Runner output visible in browser
    },
    jasmineHtmlReporter: {
      suppressAll: true // removes the duplicated traces
    },
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage/angular-awesome'),
      subdir: '.',
      reporters: [
        { type: 'html' },
        { type: 'text-summary' }
      ]
    },
    reporters: ['progress', 'kjhtml'],
    browsers: ['Chrome'],
    captureTimeout: 120000,
    browserDisconnectTimeout: 120000,
    browserDisconnectTolerance: 3,
    browserNoActivityTimeout: 240000,
    concurrency: 2,
    restartOnFileChange: true
  });
};
