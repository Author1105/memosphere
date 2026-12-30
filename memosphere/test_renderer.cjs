const fs = require('fs');
const path = require('path');
const vm = require('vm');

const sourcePath = path.join(__dirname, 'client.js');
let source = fs.readFileSync(sourcePath, 'utf8');
source = source.replace(
  "    return {\n      inject: ['slots'],",
  "    return {\n      __SceneRenderer: SceneRenderer,\n      __buildScene: buildScene,\n      __createDefaultState: createDefaultState,\n      __CITIES: CITIES,\n      inject: ['slots'],"
);

function gradient() {
  return { addColorStop() {} };
}

function makeCtx(canvas) {
  const ctx = {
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
  return ctx;
}

let loaded;
class FakeImage {
  constructor() {
    this.complete = false;
    this.naturalWidth = 0;
    this.naturalHeight = 0;
  }
  set src(value) {
    this._src = value;
  }
  get src() { return this._src; }
}

const canvas = {
  width: 1200, height: 700, style: {},
  parentElement: { clientWidth: 1200, clientHeight: 700 },
  addEventListener() {}, removeEventListener() {},
  getBoundingClientRect() { return { left: 0, top: 0, width: 1200, height: 700 }; },
  getContext() { return makeCtx(canvas); },
  setPointerCapture() {},
  toDataURL() { return 'data:image/png;base64,'; },
};

const windowStub = {
  devicePixelRatio: 1,
  requestAnimationFrame() { return 1; },
  cancelAnimationFrame() {},
  setTimeout() { return 1; },
  clearTimeout() {},
  localStorage: { getItem() { return null; }, setItem() {} },
  addEventListener() {}, removeEventListener() {},
  __ModuleLoader__: { load(mod) { loaded = mod; } },
};
const documentStub = {
  hidden: false,
  fullscreenElement: null,
  createElement() { return canvas; },
  addEventListener() {}, removeEventListener() {},
  body: { appendChild() {}, removeChild() {} },
};
const context = {
  window: windowStub,
  document: documentStub,
  Image: FakeImage,
  performance: { now: () => 1000 },
  console,
  Math, Date, JSON, Set, Map, Array, Object, Number, String, Boolean,
  encodeURIComponent, decodeURIComponent, setTimeout, clearTimeout,
};
context.globalThis = context;
vm.createContext(context);
vm.runInContext(source, context, { filename: 'client.js' });

if (!loaded) throw new Error('module did not register');
const ReactStub = {
  createElement() { return null; },
  useState(v) { return [v, function () {}]; },
  useEffect() {}, useMemo(fn) { return fn(); }, useRef(v) { return { current: v }; },
  useCallback(fn) { return fn; }, useLayoutEffect() {},
};
const plugin = loaded.factory((name) => {
  if (name === 'react') return ReactStub;
  return {};
});
const { __SceneRenderer: SceneRenderer, __createDefaultState: createDefaultState, __buildScene: buildScene, __CITIES: CITIES } = plugin;
const state = createDefaultState();
const renderer = new SceneRenderer(canvas);
let frames = 0;
for (const city of CITIES) {
  for (const hour of [6.2, 12, 17.6, 20.2, 22.5]) {
    const trip = {
      id: 'test-' + city.id + '-' + hour,
      cityId: city.id,
      title: city.name + ' test',
      date: '2026-10-01',
      hour,
      weather: ['clear', 'cloudy', 'rain', 'snow', 'mist'][frames % 5],
      temperature: 4300,
      photos: [],
      elements: buildScene(city, 77, 0),
    };
    renderer.setScene(trip, state.settings, { instant: true });
    renderer.render(1000 + frames * 16, 0.016);
    frames += 1;
  }
}
renderer.setSelected(state.trips[0].elements[1].id);
renderer.render(2000, 0.016);
console.log('OK frames=' + frames + ', cities=' + CITIES.length + ', elements=' + state.trips[0].elements.length + ', calls=' + renderer.drawCalls);
