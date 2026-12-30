const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createRequire } = require('module');

const req = createRequire(path.join(__dirname, '..', '.tmp', 'react-ssr', 'package.json'));
const React = req('react');
const ReactDOMServer = req('react-dom/server');

let source = fs.readFileSync(path.join(__dirname, 'client.js'), 'utf8');
source = source.replace(
  "    return {\n      inject: ['slots'],",
  "    return {\n      __MemoSphereApp: MemoSphereApp,\n      __SceneRenderer: SceneRenderer,\n      __buildScene: buildScene,\n      __createDefaultState: createDefaultState,\n      inject: ['slots'],"
);

const windowStub = {
  devicePixelRatio: 1,
  localStorage: { getItem() { return null; }, setItem() {} },
  requestAnimationFrame() { return 1; },
  cancelAnimationFrame() {},
  setTimeout, clearTimeout,
  addEventListener() {}, removeEventListener() {},
  __ModuleLoader__: { load(mod) { windowStub.__loaded = mod; } },
};
global.window = windowStub;
global.document = {
  hidden: false,
  createElement() { return { style: {}, addEventListener() {}, removeEventListener() {}, appendChild() {}, remove() {} }; },
  addEventListener() {}, removeEventListener() {},
  body: { appendChild() {}, remove() {} },
  head: { appendChild() {} },
};
global.Image = class {};
global.performance = { now: () => 1000 };

vm.runInThisContext(source, { filename: 'client.js' });
const loaded = windowStub.__loaded;
if (!loaded) throw new Error('module did not register');
const plugin = loaded.factory((name) => {
  if (name === 'react') return React;
  if (name === 'react-dom') return {};
  return {};
});
const App = plugin.__MemoSphereApp;
const element = React.createElement(App);
const html = ReactDOMServer.renderToString(element);
console.log('SSR OK, html length =', html.length, 'has MemoSphere =', html.includes('MemoSphere'));
console.log('has timeline =', html.includes('旅行时间轴'), 'has map =', html.includes('中国旅行足迹') === false ? 'map hidden by default' : 'map visible');
