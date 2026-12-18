const fs = require('node:fs');
const path = require('node:path');

module.exports = config => {
  require('./karma.conf')(config);
  const root = path.resolve(process.env.WEB_AWESOME_PRO_DIR || 'C:/Java/install-parts/webawesome').replaceAll('\\', '/');
  const editor = root + '/components/rich-text-editor/rich-text-editor.js';
  if (!fs.existsSync(editor)) throw new Error('Set WEB_AWESOME_PRO_DIR to the extracted Web Awesome Pro distribution.');
  // Serve the licensed modules only to this local browser run. Nothing is bundled or copied.
  config.set({
    hostname: '127.0.0.1',
    listenAddress: '127.0.0.1',
  });
  // The Angular builder supplies its own files array after config parsing.
  function addEditor(files) {
    files.unshift(
      { pattern: editor, type: 'module', watched: false, included: true, served: true },
      { pattern: root + '/**/*.js', included: false, watched: false, served: true, nocache: true }
    );
  }
  addEditor.$inject = ['config.files'];
  config.plugins.push({ 'framework:proEditor': ['factory', addEditor] });
  config.frameworks.push('proEditor');
};
