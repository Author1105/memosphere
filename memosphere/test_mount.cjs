const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createRequire } = require('module');
const { JSDOM } = require(path.join(__dirname, '..', '.tmp', 'react-ssr', 'node_modules', 'jsdom'));

const req = createRequire(path.join(__dirname, '..', '.tmp', 'react-ssr', 'package.json'));
const React = req('react');
const ReactDOMClient = req('react-dom/client');
const { act } = req('react-dom/test-utils');

const dom = new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
});
const { window } = dom;
global.window = window;
global.document = window.document;
global.navigator = window.navigator;
global.HTMLElement = window.HTMLElement;
global.Image = window.Image;
global.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
global.IS_REACT_ACT_ENVIRONMENT = true;
window.ResizeObserver = global.ResizeObserver;

function gradient() { return { addColorStop() {} }; }
function makeCtx(canvas) {
  return {
    canvas,
    fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, globalAlpha: 1,
    font: '10px sans-serif', textAlign: 'left', textBaseline: 'alphabetic',
    shadowColor: 'transparent', shadowBlur: 0, lineCap: 'butt', lineJoin: 'miter',
    save() {}, restore() {}, setTransform() {}, clearRect() {}, fillRect() {},
    beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, fill() {}, stroke() {},
    arc() {}, ellipse() {}, quadraticCurveTo() {}, bezierCurveTo() {}, rect() {},
    clip() {}, drawImage() {}, translate() {}, rotate() {}, scale() {},
    setLineDash() {}, fillText() {}, strokeText() {}, strokeRect() {},
    measureText(text) { return { width: String(text).length * 6 }; },
    createLinearGradient() { return gradient(); },
    createRadialGradient() { return gradient(); },
  };
}
window.HTMLCanvasElement.prototype.getContext = function () {
  if (!this.__ctx) this.__ctx = makeCtx(this);
  return this.__ctx;
};
window.HTMLCanvasElement.prototype.toDataURL = function () { return 'data:image/png;base64,'; };
window.HTMLElement.prototype.requestFullscreen = function () { return Promise.resolve(); };
window.document.exitFullscreen = function () { return Promise.resolve(); };

let source = fs.readFileSync(path.join(__dirname, 'client.js'), 'utf8');
source = source.replace(
  "    return {\n      inject: ['slots'],",
  "    return {\n      __MemoSphereApp: MemoSphereApp,\n      inject: ['slots'],"
);
window.__ModuleLoader__ = { load(mod) { window.__loaded = mod; } };
vm.runInThisContext(source, { filename: 'client.js' });
const plugin = window.__loaded.factory((name) => {
  if (name === 'react') return React;
  if (name === 'react-dom') return {};
  return {};
});
const App = plugin.__MemoSphereApp;
const errors = [];
const origError = console.error;
console.error = function (...args) { errors.push(args.map(String).join(' ')); origError.apply(console, args); };

async function run() {
  const root = ReactDOMClient.createRoot(document.getElementById('root'));
  await act(async function () {
    root.render(React.createElement(App));
    await new Promise((resolve) => setTimeout(resolve, 80));
  });
  const app = document.querySelector('.ms-app');
  if (!app) throw new Error('app did not mount');
  const nodes = document.querySelectorAll('.ms-node');
  console.log('mounted, nodes=' + nodes.length + ', layers=' + document.querySelectorAll('.ms-layer').length + ', canvas=' + !!document.querySelector('canvas'));

  await act(async function () {
    nodes[1].dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  console.log('selected node:', document.querySelector('.ms-node.is-active .ms-node-title').textContent);

  const tabs = Array.from(document.querySelectorAll('.ms-tab'));
  await act(async function () {
    tabs[3].dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  console.log('map svg:', !!document.querySelector('.ms-map-svg'), 'city dots:', document.querySelectorAll('.ms-map-dot').length);

  const inactiveDot = Array.from(document.querySelectorAll('.ms-map-dot')).find((g) => !g.classList.contains('is-active'));
  await act(async function () {
    inactiveDot.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  console.log('map moved:', document.querySelector('.ms-map-coord strong').textContent);

  await act(async function () {
    tabs[0].dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  const before = document.querySelectorAll('.ms-layer').length;
  const addBtn = document.querySelector('.ms-palette-btn');
  await act(async function () {
    addBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  const after = document.querySelectorAll('.ms-layer').length;
  console.log('add element:', before, '->', after, 'inspector=', !!document.querySelector('.ms-inspector'));

  const themeBtn = document.querySelector('.ms-theme-dot[data-theme-id="lake"]');
  await act(async function () {
    themeBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  console.log('theme:', document.querySelector('.ms-app').getAttribute('data-theme'));

  const addTrip = Array.from(document.querySelectorAll('.ms-primary-btn')).find((b) => b.textContent.includes('新时间节点'));
  await act(async function () {
    addTrip.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  console.log('add modal:', !!document.querySelector('.ms-modal'), 'city choices:', document.querySelectorAll('.ms-city-choice').length);
  const close = document.querySelector('.ms-modal-close');
  await act(async function () {
    close.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });

  await act(async function () {
    addTrip.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  const form = document.querySelector('.ms-modal form');
  await act(async function () {
    form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
    await new Promise((resolve) => setTimeout(resolve, 80));
  });
  console.log('after create:', document.querySelectorAll('.ms-node').length, 'modal=', !!document.querySelector('.ms-modal'));

  const nodeDelete = document.querySelector('.ms-node-delete');
  await act(async function () {
    nodeDelete.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  const confirmDelete = document.querySelector('.ms-modal .ms-primary-btn');
  console.log('delete confirm:', !!confirmDelete, confirmDelete ? confirmDelete.textContent : '');
  await act(async function () {
    confirmDelete.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 60));
  });
  console.log('after delete:', document.querySelectorAll('.ms-node').length);

  const tabs2 = Array.from(document.querySelectorAll('.ms-tab'));
  await act(async function () {
    tabs2[5].dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  const feedbackForm = document.querySelector('.ms-feedback-hero').parentElement.querySelector('form');
  await act(async function () {
    feedbackForm.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
    await new Promise((resolve) => setTimeout(resolve, 40));
  });
  console.log('feedback items:', document.querySelectorAll('.ms-feedback-item').length);

  await act(async function () {
    root.unmount();
  });
  console.log('errors=' + errors.length);
  if (errors.length) console.log(errors.slice(0, 5).join('\n---\n'));
  if (errors.some((e) => e.includes('The above error occurred') || e.includes('Uncaught'))) process.exitCode = 1;
}
run().catch(function (err) {
  console.error(err);
  process.exitCode = 1;
});
