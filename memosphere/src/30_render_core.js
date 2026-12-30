    const SKY_KEYS = [
      { h: 0, top: '#05091a', bottom: '#111a34', sun: '#8fa8dc', amb: 0.38, tint: '#7e92c8' },
      { h: 4.4, top: '#101b36', bottom: '#5c5774', sun: '#d7b2a0', amb: 0.42, tint: '#9c8fb8' },
      { h: 6.2, top: '#6f8fb4', bottom: '#f0c2a4', sun: '#ffe0b0', amb: 0.52, tint: '#ffd0a8' },
      { h: 8.4, top: '#8cbbd7', bottom: '#d7e8e8', sun: '#fff5dc', amb: 0.64, tint: '#fff0d0' },
      { h: 12, top: '#7fb6dc', bottom: '#dcebed', sun: '#fffaf0', amb: 0.72, tint: '#fff8e8' },
      { h: 15.6, top: '#91b8cd', bottom: '#eee1c8', sun: '#ffe6b8', amb: 0.64, tint: '#ffd8a8' },
      { h: 17.8, top: '#6d7ca8', bottom: '#efa77e', sun: '#ffb277', amb: 0.54, tint: '#ffb080' },
      { h: 19.4, top: '#26315d', bottom: '#935f73', sun: '#e2a08e', amb: 0.46, tint: '#d69a90' },
      { h: 21.2, top: '#0a1029', bottom: '#1d2542', sun: '#b7c4e8', amb: 0.4, tint: '#8f9dcc' },
      { h: 24, top: '#05091a', bottom: '#111a34', sun: '#8fa8dc', amb: 0.38, tint: '#7e92c8' },
    ];

    const DIM = {
      glassTower: { w: 3.2, h: 15, d: 3.2 },
      tower: { w: 2.8, h: 11, d: 2.8 },
      house: { w: 3.6, h: 3.2, d: 2.9 },
      shop: { w: 3.8, h: 3.0, d: 2.7 },
      pagoda: { w: 2.8, h: 8.4, d: 2.8 },
      temple: { w: 5.6, h: 4.2, d: 4.2 },
      courtyard: { w: 5.8, h: 3.0, d: 5.2 },
      dome: { w: 4.2, h: 4.4, d: 4.2 },
      lighthouse: { w: 2.2, h: 8.4, d: 2.2 },
      wall: { w: 16, h: 2.8, d: 1.6 },
      bridge: { w: 12, h: 1.8, d: 3.2 },
      stiltHouse: { w: 4.2, h: 4.0, d: 3.4 },
      yurt: { w: 3.8, h: 2.2, d: 3.8 },
      station: { w: 7.4, h: 4.2, d: 5.4 },
      dogSled: { w: 2.6, h: 1.5, d: 1.2 },
      mailbox: { w: 0.7, h: 1.3, d: 0.6 },
      palace: { w: 7.4, h: 10.5, d: 5.4 },
      arch: { w: 5.6, h: 5.4, d: 1.4 },
      karst: { w: 5.4, h: 13, d: 4.6 },
      tree: { w: 1.2, h: 4.2, d: 1.2 },
      pine: { w: 1.1, h: 5.2, d: 1.1 },
      willow: { w: 1.2, h: 4.4, d: 1.2 },
      palm: { w: 1.0, h: 5.6, d: 1.0 },
      bamboo: { w: 1.0, h: 4.0, d: 1.0 },
      flower: { w: 1.2, h: 1.0, d: 1.2 },
      rock: { w: 2.4, h: 1.8, d: 2.0 },
      person: { w: 0.72, h: 1.72, d: 0.4 },
      child: { w: 0.56, h: 1.18, d: 0.34 },
      panda: { w: 0.82, h: 0.95, d: 0.7 },
      cat: { w: 0.55, h: 0.48, d: 0.38 },
      dog: { w: 0.72, h: 0.7, d: 0.42 },
      bird: { w: 0.8, h: 0.5, d: 0.2 },
      boat: { w: 4.2, h: 1.5, d: 1.8 },
      car: { w: 2.8, h: 1.3, d: 1.3 },
      bus: { w: 5.4, h: 2.2, d: 1.7 },
      bike: { w: 1.4, h: 1.2, d: 0.5 },
      lamp: { w: 0.34, h: 3.4, d: 0.34 },
      bench: { w: 1.8, h: 0.8, d: 0.6 },
      stall: { w: 2.6, h: 2.2, d: 1.5 },
      lantern: { w: 0.6, h: 2.6, d: 0.6 },
      flag: { w: 0.8, h: 3.8, d: 0.3 },
      sign: { w: 1.1, h: 2.1, d: 0.3 },
      fountain: { w: 3.6, h: 1.3, d: 3.6 },
      photoFrame: { w: 1.8, h: 2.4, d: 0.3 },
      pier: { w: 7, h: 0.6, d: 2.8 },
    };

    class SceneRenderer {
      constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d', { alpha: false });
        this.width = 800;
        this.height = 600;
        this.dpr = 1;
        this.camera = { yaw: 0.5, pitch: 0.3, dist: 40, tx: 0, ty: 1.4, tz: 0 };
        this.goal = Object.assign({}, this.camera);
        this.fly = null;
        this.fov = 52 * Math.PI / 180;
        this.clock = 0;
        this.scene = null;
        this.city = CITIES[0];
        this.elements = [];
        this.settings = { quality: 'high', shadows: true, fog: true, grid: false, autoRotate: false };
        this.hour = 17;
        this.weather = 'clear';
        this.temperature = 4300;
        this.sky = SKY_KEYS[0];
        this.lightDir = { x: 0.5, y: 0.8, z: 0.3 };
        this.lightTint = { r: 255, g: 240, b: 220 };
        this.ambient = 0.6;
        this.night = 0;
        this.selectedId = null;
        this.moveMode = false;
        this.hoverId = null;
        this.primitives = [];
        this.hits = new Map();
        this.images = new Map();
        this.photoMap = new Map();
        this.photoImages = new Map();
        this.particles = [];
        this.stars = [];
        this.cloudSeed = [];
        this.raf = null;
        this.running = false;
        this.lastFrame = 0;
        this.lastRender = 0;
        this.fps = 60;
        this.fpsCount = 0;
        this.fpsStarted = 0;
        this.drawCalls = 0;
        this.onStats = null;
        this.onElementMove = null;
        this.drag = null;
        this.pointer = null;
        this.pointers = new Map();
        this.pinch = null;
        this.touch = false;
        this.dirty = true;
        this.renderedOnce = false;
        this.lastInteraction = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        this._bind();
        this._seedAtmosphere();
        this.resize();
      }

      _bind() {
        this._onDown = (e) => this.pointerDown(e);
        this._onMove = (e) => this.pointerMove(e);
        this._onUp = (e) => this.pointerUp(e);
        this._onWheel = (e) => this.wheel(e);
        this._onLeave = () => { this.pointer = null; this.canvas.style.cursor = 'grab'; };
        this._onDouble = () => this.resetCamera();
        this.canvas.addEventListener('pointerdown', this._onDown);
        this.canvas.addEventListener('pointermove', this._onMove);
        this.canvas.addEventListener('pointerup', this._onUp);
        this.canvas.addEventListener('pointercancel', this._onUp);
        this.canvas.addEventListener('pointerleave', this._onLeave);
        this.canvas.addEventListener('wheel', this._onWheel, { passive: false });
        this.canvas.addEventListener('dblclick', this._onDouble);
      }

      _seedAtmosphere() {
        const r = $.rng(20261124);
        this.stars = Array.from({ length: 150 }, () => ({
          x: r(), y: r() * 0.7, s: 0.5 + r() * 1.8, p: r() * 6.28,
        }));
        this.cloudSeed = Array.from({ length: 9 }, (_, i) => ({
          x: r(), y: 0.08 + r() * 0.36, w: 0.1 + r() * 0.24, h: 0.018 + r() * 0.04, speed: 0.001 + r() * 0.003, a: 0.12 + r() * 0.28, i,
        }));
        this.particles = Array.from({ length: 160 }, (_, i) => ({
          x: r(), y: r(), z: r(), s: 0.4 + r() * 1.8, p: r() * 6.28, i,
        }));
      }

      setStatsListener(fn) { this.onStats = fn; }

      setSelected(id) {
        this.selectedId = id;
        this.dirty = true;
        this.lastInteraction = performance.now();
      }

      setMoveMode(on) {
        this.moveMode = !!on;
        this.canvas.style.cursor = on ? 'crosshair' : 'grab';
        this.dirty = true;
      }

      setScene(trip, settings, options) {
        const opts = options || {};
        const prevId = this.scene ? this.scene.id : null;
        const prevCityId = this.city ? this.city.id : null;
        this.scene = trip;
        this.city = CITY_BY_ID[trip.cityId] || CITIES[0];
        this.elements = (trip.elements || []).slice();
        this.settings = Object.assign({}, this.settings, settings || {});
        this.hour = typeof trip.hour === 'number' ? trip.hour : this.city.bestHour;
        this.weather = trip.weather || this.city.bestWeather;
        this.temperature = trip.temperature || 4300;
        this.selectedId = opts.selectedId === undefined ? this.selectedId : opts.selectedId;
        this._loadPhotos(trip);
        this._updateLight();
        if (prevId !== trip.id || opts.resetCamera || prevCityId !== this.city.id) {
          const c = this.city.camera || { yaw: 0.5, pitch: 0.3, dist: 40 };
          this.fly = {
            from: Object.assign({}, this.camera),
            to: { yaw: c.yaw, pitch: c.pitch, dist: c.dist, tx: 0, ty: 1.4, tz: 0 },
            t: 0,
            dur: opts.instant ? 0.001 : 0.85,
          };
        }
        this.dirty = true;
      }

      _loadPhotos(trip) {
        const photos = (trip && trip.photos) || [];
        const ids = new Set(photos.map((p) => p.id));
        photos.forEach((photo) => {
          if (!photo || !photo.dataUrl) return;
          this.photoMap.set(photo.id, photo);
          if (this.photoImages.has(photo.id)) return;
          const img = new Image();
          img.onload = () => { this.dirty = true; };
          img.onerror = () => {};
          img.src = photo.dataUrl;
          this.photoImages.set(photo.id, img);
        });
        Array.from(this.photoImages.keys()).forEach((id) => {
          if (!ids.has(id)) {
            this.photoImages.delete(id);
            this.photoMap.delete(id);
          }
        });
      }

      _updateLight() {
        const hour = this.hour;
        let a = SKY_KEYS[0];
        let b = SKY_KEYS[SKY_KEYS.length - 1];
        for (let i = 0; i < SKY_KEYS.length - 1; i += 1) {
          if (hour >= SKY_KEYS[i].h && hour <= SKY_KEYS[i + 1].h) { a = SKY_KEYS[i]; b = SKY_KEYS[i + 1]; break; }
        }
        const t = $.clamp($.invLerp(a.h, b.h, hour), 0, 1);
        this.sky = {
          top: $.mix(a.top, b.top, t),
          bottom: $.mix(a.bottom, b.bottom, t),
          sun: $.mix(a.sun, b.sun, t),
          amb: $.lerp(a.amb, b.amb, t),
          tint: $.mix(a.tint, b.tint, t),
          hour,
        };
        this.ambient = this.sky.amb;
        this.night = $.clamp(Math.max(hour >= 19 ? (hour - 19) / 2.4 : 0, hour < 5.5 ? (5.5 - hour) / 2.4 : 0), 0, 1);
        const dayProgress = $.clamp((hour - 6) / 12, 0, 1);
        const angle = dayProgress * Math.PI;
        const sy = Math.sin(angle);
        const sx = Math.cos(angle);
        this.lightDir = { x: sx, y: Math.max(0.08, sy), z: 0.36 };
        const len = Math.hypot(this.lightDir.x, this.lightDir.y, this.lightDir.z) || 1;
        this.lightDir = { x: this.lightDir.x / len, y: this.lightDir.y / len, z: this.lightDir.z / len };
        const kelvin = $.kelvinRgb(this.temperature);
        this.lightTint = { r: kelvin.r, g: kelvin.g, b: kelvin.b };
      }

      resize() {
        const parent = this.canvas.parentElement;
        if (!parent) return;
        const w = Math.max(280, parent.clientWidth || 800);
        const h = Math.max(240, parent.clientHeight || 600);
        const q = QUALITY[this.settings.quality] || QUALITY.high;
        const dpr = Math.min(window.devicePixelRatio || 1, q.dpr);
        if (this.width === w && this.height === h && this.dpr === dpr) return;
        this.width = w;
        this.height = h;
        this.dpr = dpr;
        this.canvas.width = Math.round(w * dpr);
        this.canvas.height = Math.round(h * dpr);
        this.canvas.style.width = w + 'px';
        this.canvas.style.height = h + 'px';
        this.dirty = true;
      }

      start() {
        if (this.running) return;
        this.running = true;
        this.lastFrame = performance.now();
        this.fpsStarted = this.lastFrame;
        const loop = (now) => {
          if (!this.running) return;
          this.raf = window.requestAnimationFrame(loop);
          if (document.hidden) return;
          const q = QUALITY[this.settings.quality] || QUALITY.high;
          const motion = this.settings.autoRotate || this.fly || this.drag || (this.weather === 'rain' || this.weather === 'snow');
          if (this.renderedOnce && !motion && !this.dirty && now - this.lastInteraction > 2200) return;
          const minDelta = 1000 / q.fps;
          if (now - this.lastRender < minDelta) return;
          const dt = Math.min(0.05, (now - this.lastFrame) / 1000) || 0.016;
          this.lastFrame = now;
          this.lastRender = now;
          this.render(now, dt);
          this.dirty = false;
          this.renderedOnce = true;
          this.fpsCount += 1;
          const elapsed = now - this.fpsStarted;
          if (elapsed > 600) {
            this.fps = Math.round((this.fpsCount * 1000) / elapsed);
            this.fpsCount = 0;
            this.fpsStarted = now;
            if (this.onStats) this.onStats({ fps: this.fps, calls: this.drawCalls, elements: this.elements.length, dpr: this.dpr });
          }
        };
        this.raf = window.requestAnimationFrame(loop);
      }

      stop() {
        this.running = false;
        if (this.raf) window.cancelAnimationFrame(this.raf);
        this.raf = null;
      }

      destroy() {
        this.stop();
        this.canvas.removeEventListener('pointerdown', this._onDown);
        this.canvas.removeEventListener('pointermove', this._onMove);
        this.canvas.removeEventListener('pointerup', this._onUp);
        this.canvas.removeEventListener('pointercancel', this._onUp);
        this.canvas.removeEventListener('pointerleave', this._onLeave);
        this.canvas.removeEventListener('wheel', this._onWheel);
        this.canvas.removeEventListener('dblclick', this._onDouble);
      }

      updateCamera(dt) {
        if (this.fly) {
          this.fly.t += dt / Math.max(0.02, this.fly.dur);
          const t = $.clamp(this.fly.t, 0, 1);
          const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          ['yaw', 'pitch', 'dist', 'tx', 'ty', 'tz'].forEach((k) => {
            this.camera[k] = $.lerp(this.fly.from[k], this.fly.to[k], e);
          });
          if (t >= 1) { this.fly = null; this.goal = Object.assign({}, this.camera); }
        } else if (this.settings.autoRotate && !this.drag) {
          this.camera.yaw += dt * 0.06;
          this.goal.yaw = this.camera.yaw;
        }
        this.camera.pitch = $.clamp(this.camera.pitch, 0.06, 1.05);
        this.camera.dist = $.clamp(this.camera.dist, 12, 95);
        this.camera.y = this.camera.ty + this.camera.dist * Math.sin(this.camera.pitch);
        this.camera.x = this.camera.tx + this.camera.dist * Math.cos(this.camera.pitch) * Math.sin(this.camera.yaw);
        this.camera.z = this.camera.tz + this.camera.dist * Math.cos(this.camera.pitch) * Math.cos(this.camera.yaw);
        if (this.camera.y < 0.8) this.camera.y = 0.8;
        const target = { x: this.camera.tx, y: this.camera.ty, z: this.camera.tz };
        const pos = { x: this.camera.x, y: this.camera.y, z: this.camera.z };
        const fwd = this._norm({ x: target.x - pos.x, y: target.y - pos.y, z: target.z - pos.z });
        const right = this._norm(this._cross(fwd, { x: 0, y: 1, z: 0 }));
        const up = this._cross(right, fwd);
        this.basis = { pos, fwd, right, up, target };
        this.focal = (this.height / 2) / Math.tan(this.fov / 2);
        this.horizonY = (this.height / 2) - this.focal * Math.tan(this.camera.pitch);
        this.fovTan = Math.tan(this.fov / 2);
      }

      _norm(v) {
        const l = Math.hypot(v.x, v.y, v.z) || 1;
        return { x: v.x / l, y: v.y / l, z: v.z / l };
      }

      _cross(a, b) {
        return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
      }

      _dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }

      toCam(p) {
        const dx = p.x - this.basis.pos.x;
        const dy = p.y - this.basis.pos.y;
        const dz = p.z - this.basis.pos.z;
        return {
          x: dx * this.basis.right.x + dy * this.basis.right.y + dz * this.basis.right.z,
          y: dx * this.basis.up.x + dy * this.basis.up.y + dz * this.basis.up.z,
          z: dx * this.basis.fwd.x + dy * this.basis.fwd.y + dz * this.basis.fwd.z,
        };
      }

      projectCam(c) {
        return {
          x: this.width / 2 + (c.x / c.z) * this.focal,
          y: this.height / 2 - (c.y / c.z) * this.focal,
          z: c.z,
        };
      }

      project(p) {
        const c = this.toCam(p);
        if (c.z <= 0.18) return null;
        return this.projectCam(c);
      }

      _clipNear(points) {
        const near = 0.18;
        const out = [];
        for (let i = 0; i < points.length; i += 1) {
          const cur = points[i];
          const prev = points[(i + points.length - 1) % points.length];
          const curIn = cur.z >= near;
          const prevIn = prev.z >= near;
          if (curIn) {
            if (!prevIn) {
              const t = (near - prev.z) / (cur.z - prev.z);
              out.push({ x: $.lerp(prev.x, cur.x, t), y: $.lerp(prev.y, cur.y, t), z: near });
            }
            out.push(cur);
          } else if (prevIn) {
            const t = (near - prev.z) / (cur.z - prev.z);
            out.push({ x: $.lerp(prev.x, cur.x, t), y: $.lerp(prev.y, cur.y, t), z: near });
          }
        }
        return out;
      }

      _screenPoints(worldPts) {
        const camPts = worldPts.map((p) => this.toCam(p));
        const clipped = this._clipNear(camPts);
        if (clipped.length < 3) return null;
        return clipped.map((c) => this.projectCam(c));
      }

      _screenLine(a, b) {
        let ca = this.toCam(a);
        let cb = this.toCam(b);
        const near = 0.18;
        if (ca.z < near && cb.z < near) return null;
        if (ca.z < near) {
          const t = (near - ca.z) / (cb.z - ca.z);
          ca = { x: $.lerp(ca.x, cb.x, t), y: $.lerp(ca.y, cb.y, t), z: near };
        } else if (cb.z < near) {
          const t = (near - cb.z) / (ca.z - cb.z);
          cb = { x: $.lerp(cb.x, ca.x, t), y: $.lerp(cb.y, ca.y, t), z: near };
        }
        return [this.projectCam(ca), this.projectCam(cb)];
      }

      addPoly(worldPts, fill, opts) {
        if (!fill) return;
        const pts = this._screenPoints(worldPts);
        if (!pts) return;
        let depth = 0;
        let minX = Infinity; let minY = Infinity; let maxX = -Infinity; let maxY = -Infinity;
        for (let i = 0; i < pts.length; i += 1) {
          const p = pts[i];
          depth += p.z;
          if (p.x < minX) minX = p.x;
          if (p.y < minY) minY = p.y;
          if (p.x > maxX) maxX = p.x;
          if (p.y > maxY) maxY = p.y;
        }
        depth /= pts.length;
        if (maxX < -80 || minX > this.width + 80 || maxY < -80 || minY > this.height + 80) return;
        const prim = {
          kind: 'poly', pts, fill, depth,
          stroke: opts && opts.stroke, lineWidth: opts && opts.lineWidth,
          alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId, noHit: opts && opts.noHit,
          glow: opts && opts.glow,
        };
        this.primitives.push(prim);
        if (!prim.noHit && prim.elemId) this._recordHit(prim.elemId, minX, minY, maxX, maxY, depth);
      }

      addLine(a, b, color, width, opts) {
        const seg = this._screenLine(a, b);
        if (!seg) return;
        const depth = (this.toCam(a).z + this.toCam(b).z) / 2;
        const prim = {
          kind: 'line', a: seg[0], b: seg[1], stroke: color,
          lineWidth: width || 1, depth,
          alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId, dash: opts && opts.dash,
        };
        this.primitives.push(prim);
        if (prim.elemId && !(opts && opts.noHit)) {
          this._recordHit(prim.elemId, Math.min(seg[0].x, seg[1].x) - 2, Math.min(seg[0].y, seg[1].y) - 2, Math.max(seg[0].x, seg[1].x) + 2, Math.max(seg[0].y, seg[1].y) + 2, depth);
        }
      }

      addEllipse(x, y, z, rx, ry, fill, opts) {
        const p = this.project({ x, y, z });
        if (!p) return;
        const r = this.focal / p.z;
        const prim = {
          kind: 'ellipse', x: p.x, y: p.y, rx: rx * r, ry: ry * r,
          fill, depth: p.z, alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId, stroke: opts && opts.stroke,
          lineWidth: opts && opts.lineWidth, rotation: opts && opts.rotation,
        };
        this.primitives.push(prim);
        if (prim.elemId) this._recordHit(prim.elemId, p.x - prim.rx, p.y - prim.ry, p.x + prim.rx, p.y + prim.ry, p.z);
      }

      addSprite(x, y, z, w, h, drawFn, opts) {
        const p = this.project({ x, y, z });
        if (!p) return;
        const scale = this.focal / p.z;
        const wpx = w * scale;
        const hpx = h * scale;
        if (wpx < 0.4 || hpx < 0.4) return;
        const prim = {
          kind: 'sprite', x: p.x, bottom: p.y, w: wpx, h: hpx, depth: p.z,
          draw: drawFn, alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId,
        };
        this.primitives.push(prim);
        if (prim.elemId) this._recordHit(prim.elemId, p.x - wpx / 2, p.y - hpx, p.x + wpx / 2, p.y + 2, p.z);
      }

      addImage(x, y, z, w, h, img, opts) {
        const p = this.project({ x, y, z });
        if (!p) return;
        const scale = this.focal / p.z;
        const prim = {
          kind: 'image', x: p.x, bottom: p.y, w: w * scale, h: h * scale,
          depth: p.z, img, alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId, caption: opts && opts.caption,
        };
        this.primitives.push(prim);
        if (prim.elemId) this._recordHit(prim.elemId, p.x - prim.w / 2, p.y - prim.h, p.x + prim.w / 2, p.y + 2, p.z);
      }

      _recordHit(id, minX, minY, maxX, maxY, depth) {
        const prev = this.hits.get(id);
        if (!prev) {
          this.hits.set(id, { minX, minY, maxX, maxY, depth });
        } else {
          prev.minX = Math.min(prev.minX, minX);
          prev.minY = Math.min(prev.minY, minY);
          prev.maxX = Math.max(prev.maxX, maxX);
          prev.maxY = Math.max(prev.maxY, maxY);
          prev.depth = Math.min(prev.depth, depth);
        }
      }

      render(now, dt) {
        this.clock = now / 1000;
        this.resize();
        this.updateCamera(dt);
        this._updateLight();
        this.hits = new Map();
        this.primitives = [];
        this.drawCalls = 0;
        const ctx = this.ctx;
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.clearRect(0, 0, this.width, this.height);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        this.drawSky(ctx);
        this.drawMountains(ctx);
        if (this.city.aurora && this.night > 0.14) this.drawAurora(ctx, $.clamp(this.horizonY, this.height * 0.08, this.height * 0.78));
        this.drawGround(ctx);
        if (this.city.water) this.drawWater(ctx);
        if (this.settings.grid) this.drawGrid(ctx);
        if (this.settings.shadows && (QUALITY[this.settings.quality] || QUALITY.high).shadows) this.drawShadows(ctx);
        this.drawSceneElements(ctx);
        this.primitives.sort((a, b) => b.depth - a.depth);
        this.drawPrimitives(ctx);
        this.drawParticles(ctx);
        this.drawAtmosphere(ctx);
        this.drawSelection(ctx);
      }

      drawPrimitives(ctx) {
        for (let i = 0; i < this.primitives.length; i += 1) {
          const p = this.primitives[i];
          ctx.globalAlpha = p.alpha == null ? 1 : p.alpha;
          if (p.kind === 'poly') {
            if (!p.pts.length) continue;
            ctx.beginPath();
            ctx.moveTo(p.pts[0].x, p.pts[0].y);
            for (let j = 1; j < p.pts.length; j += 1) ctx.lineTo(p.pts[j].x, p.pts[j].y);
            ctx.closePath();
            if (p.glow) {
              ctx.shadowColor = p.glow;
              ctx.shadowBlur = 14;
            }
            ctx.fillStyle = p.fill;
            ctx.fill();
            ctx.shadowBlur = 0;
            if (p.stroke) {
              ctx.strokeStyle = p.stroke;
              ctx.lineWidth = p.lineWidth || 0.6;
              ctx.stroke();
            }
            this.drawCalls += 1;
          } else if (p.kind === 'line') {
            ctx.beginPath();
            ctx.moveTo(p.a.x, p.a.y);
            ctx.lineTo(p.b.x, p.b.y);
            ctx.strokeStyle = p.stroke;
            ctx.lineWidth = p.lineWidth || 1;
            if (p.dash) ctx.setLineDash(p.dash); else ctx.setLineDash([]);
            ctx.stroke();
            ctx.setLineDash([]);
            this.drawCalls += 1;
          } else if (p.kind === 'ellipse') {
            ctx.beginPath();
            ctx.ellipse(p.x, p.y, Math.max(0.3, p.rx), Math.max(0.3, p.ry), p.rotation || 0, 0, Math.PI * 2);
            if (p.fill) { ctx.fillStyle = p.fill; ctx.fill(); }
            if (p.stroke) { ctx.strokeStyle = p.stroke; ctx.lineWidth = p.lineWidth || 1; ctx.stroke(); }
            this.drawCalls += 1;
          } else if (p.kind === 'sprite') {
            ctx.save();
            p.draw(ctx, p.x, p.bottom, p.w, p.h, p.depth);
            ctx.restore();
            this.drawCalls += 1;
          } else if (p.kind === 'image') {
            if (p.img && p.img.complete && p.img.naturalWidth) {
              const ratio = p.img.naturalWidth / p.img.naturalHeight;
              let iw = p.w;
              let ih = p.h;
              if (iw / ih > ratio) iw = ih * ratio; else ih = iw / ratio;
              ctx.save();
              ctx.translate(p.x, p.bottom - p.h / 2);
              ctx.drawImage(p.img, -iw / 2, -ih / 2, iw, ih);
              ctx.restore();
              this.drawCalls += 1;
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      drawGrid(ctx) {
        // Projected ground grid drawn after objects would float; instead this
        // back layer is intentionally subtle and depth-aware.
        ctx.save();
        ctx.globalAlpha = 0.24;
        ctx.strokeStyle = this.night > 0.3 ? 'rgba(175,205,220,.55)' : 'rgba(255,255,255,.55)';
        ctx.lineWidth = 0.7;
        for (let i = -30; i <= 30; i += 4) {
          const a = this.project({ x: i, y: 0.02, z: -30 });
          const b = this.project({ x: i, y: 0.02, z: 30 });
          if (a && b) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
          const c = this.project({ x: -30, y: 0.02, z: i });
          const d = this.project({ x: 30, y: 0.02, z: i });
          if (c && d) { ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke(); }
        }
        ctx.restore();
      }

      drawAtmosphere(ctx) {
        const haze = this.city.palette.haze;
        if (this.settings.fog !== false) {
          const fog = (WEATHERS.find((w) => w.id === this.weather) || WEATHERS[0]).fog;
          const g = ctx.createLinearGradient(0, this.horizonY - 40, 0, this.height * 0.95);
          g.addColorStop(0, $.rgba(haze, $.clamp(fog * 0.8, 0, 0.5)));
          g.addColorStop(0.45, $.rgba(haze, $.clamp(fog * 0.2, 0, 0.16)));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, Math.max(0, this.horizonY - 40), this.width, this.height);
        }
        if (this.night > 0.2) {
          const g = ctx.createLinearGradient(0, 0, 0, this.height);
          g.addColorStop(0, 'rgba(4,8,22,' + (this.night * 0.2) + ')');
          g.addColorStop(0.6, 'rgba(4,8,22,' + (this.night * 0.08) + ')');
          g.addColorStop(1, 'rgba(4,8,22,' + (this.night * 0.28) + ')');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, this.width, this.height);
        }
        const v = ctx.createRadialGradient(this.width / 2, this.height / 2, Math.min(this.width, this.height) * 0.28, this.width / 2, this.height / 2, Math.max(this.width, this.height) * 0.82);
        v.addColorStop(0, 'rgba(0,0,0,0)');
        v.addColorStop(1, 'rgba(2,6,12,0.28)');
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, this.width, this.height);
      }

      drawParticles(ctx) {
        const weather = WEATHERS.find((w) => w.id === this.weather) || WEATHERS[0];
        if (!weather.particle) return;
        const q = QUALITY[this.settings.quality] || QUALITY.high;
        const count = Math.floor(this.particles.length * q.particles * (weather.particle === 'rain' ? 0.8 : 0.7));
        ctx.save();
        if (weather.particle === 'rain') {
          ctx.strokeStyle = 'rgba(205,226,235,0.42)';
          ctx.lineWidth = 0.9;
          for (let i = 0; i < count; i += 1) {
            const p = this.particles[i];
            const x = ((p.x * this.width + this.clock * 130 * (0.6 + p.z)) % (this.width + 120)) - 60;
            const y = ((p.y * this.height + this.clock * 420 * (0.6 + p.z)) % (this.height + 120)) - 60;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x - 5, y + 16 + p.s * 8);
            ctx.stroke();
          }
        } else {
          for (let i = 0; i < count; i += 1) {
            const p = this.particles[i];
            const x = ((p.x * this.width + Math.sin(this.clock * 0.35 + p.p) * 28 + this.clock * 18) % (this.width + 40)) - 20;
            const y = ((p.y * this.height + this.clock * (20 + p.s * 18)) % (this.height + 40)) - 20;
            ctx.globalAlpha = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(p.p + this.clock));
            ctx.fillStyle = '#f7fbff';
            ctx.beginPath();
            ctx.arc(x, y, p.s * 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      drawSelection(ctx) {
        if (!this.selectedId) return;
        const el = this.elements.find((e) => e.id === this.selectedId);
        if (!el) return;
        const accent = '#ffd28a';
        const ring = [];
        const r = Math.max(1.1, (DIM[el.type] ? DIM[el.type].w : 1.6) * 0.62 * (el.scale || 1));
        for (let i = 0; i <= 32; i += 1) {
          const a = (i / 32) * Math.PI * 2;
          ring.push({ x: el.x + Math.cos(a) * r, y: 0.035, z: el.z + Math.sin(a) * r });
        }
        const pts = this._screenPoints(ring);
        if (pts) {
          ctx.save();
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.closePath();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.8;
          ctx.shadowColor = 'rgba(255,200,120,.8)';
          ctx.shadowBlur = 12;
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.fillStyle = 'rgba(255,206,130,.10)';
          ctx.fill();
          ctx.restore();
        }
        const p = this.project({ x: el.x, y: 0.1, z: el.z });
        if (p) {
          const label = el.name || (TYPE_BY_ID[el.type] || {}).name || '场景元素';
          ctx.save();
          ctx.font = '600 11px "Microsoft YaHei", "PingFang SC", sans-serif';
          const tw = ctx.measureText(label).width;
          const x = p.x - tw / 2 - 9;
          const y = p.y - 18;
          ctx.fillStyle = 'rgba(18,26,32,.78)';
          ctx.beginPath();
          ctx.roundRect ? ctx.roundRect(x, y - 13, tw + 18, 21, 10) : ctx.rect(x, y - 13, tw + 18, 21);
          ctx.fill();
          ctx.fillStyle = '#ffe4b5';
          ctx.fillText(label, x + 9, y + 2);
          ctx.restore();
        }
      }

      screenToGround(px, py) {
        if (!this.basis) return null;
        const ndcX = (px / this.width) * 2 - 1;
        const ndcY = 1 - (py / this.height) * 2;
        const dir = this._norm({
          x: this.basis.fwd.x + this.basis.right.x * ndcX * this.fovTan * (this.width / this.height) + this.basis.up.x * ndcY * this.fovTan,
          y: this.basis.fwd.y + this.basis.right.y * ndcX * this.fovTan * (this.width / this.height) + this.basis.up.y * ndcY * this.fovTan,
          z: this.basis.fwd.z + this.basis.right.z * ndcX * this.fovTan * (this.width / this.height) + this.basis.up.z * ndcY * this.fovTan,
        });
        if (Math.abs(dir.y) < 0.0001) return null;
        const t = -this.basis.pos.y / dir.y;
        if (t <= 0) return null;
        return {
          x: this.basis.pos.x + dir.x * t,
          z: this.basis.pos.z + dir.z * t,
        };
      }

      pick(px, py) {
        let best = null;
        this.hits.forEach((hit, id) => {
          if (px >= hit.minX - 3 && px <= hit.maxX + 3 && py >= hit.minY - 3 && py <= hit.maxY + 3) {
            if (!best || hit.depth < best.depth) best = { id, depth: hit.depth, hit };
          }
        });
        return best;
      }

      _localPoint(e) {
        const rect = this.canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }

      pointerDown(e) {
        if (e.button === 2) return;
        this.dirty = true;
        this.lastInteraction = performance.now();
        const p = this._localPoint(e);
        this.pointers.set(e.pointerId, p);
        this.canvas.setPointerCapture && this.canvas.setPointerCapture(e.pointerId);
        const hit = this.pick(p.x, p.y);
        if (hit) {
          this.selectedId = hit.id;
          if (this.onSelect) this.onSelect(hit.id);
        }
        const el = hit ? this.elements.find((x) => x.id === hit.id) : null;
        const canMove = this.moveMode || e.altKey;
        if (el && canMove) {
          const ground = this.screenToGround(p.x, p.y);
          if (ground) {
            this.drag = { mode: 'element', id: el.id, ox: el.x - ground.x, oz: el.z - ground.z, moved: false, x: el.x, z: el.z };
            this.canvas.style.cursor = 'grabbing';
            return;
          }
        }
        this.drag = { mode: 'orbit', lastX: p.x, lastY: p.y, moved: false, hitId: hit && hit.id };
        this.fly = null;
        this.canvas.style.cursor = 'grabbing';
      }

      pointerMove(e) {
        this.lastInteraction = performance.now();
        this.dirty = true;
        const p = this._localPoint(e);
        if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, p);
        if (!this.drag) {
          const hit = this.pick(p.x, p.y);
          this.hoverId = hit ? hit.id : null;
          this.canvas.style.cursor = this.moveMode ? (hit ? 'move' : 'crosshair') : (hit ? 'pointer' : 'grab');
          return;
        }
        if (this.drag.mode === 'orbit') {
          const dx = p.x - this.drag.lastX;
          const dy = p.y - this.drag.lastY;
          if (Math.abs(dx) + Math.abs(dy) > 2) this.drag.moved = true;
          this.camera.yaw -= dx * 0.006;
          this.camera.pitch = $.clamp(this.camera.pitch + dy * 0.004, 0.08, 0.95);
          this.goal.yaw = this.camera.yaw;
          this.goal.pitch = this.camera.pitch;
          this.drag.lastX = p.x;
          this.drag.lastY = p.y;
        } else if (this.drag.mode === 'element') {
          const ground = this.screenToGround(p.x, p.y);
          if (ground) {
            const el = this.elements.find((x) => x.id === this.drag.id);
            if (el) {
              el.x = ground.x + this.drag.ox;
              el.z = ground.z + this.drag.oz;
              this.drag.x = el.x;
              this.drag.z = el.z;
              this.drag.moved = true;
            }
          }
        }
      }

      pointerUp(e) {
        this.pointers.delete(e.pointerId);
        if (this.drag) {
          if (this.drag.mode === 'element' && this.drag.moved && this.onElementMove) {
            this.onElementMove(this.drag.id, this.drag.x, this.drag.z);
          }
          this.drag = null;
        }
        this.canvas.style.cursor = this.moveMode ? 'crosshair' : 'grab';
      }

      wheel(e) {
        e.preventDefault();
        this.dirty = true;
        this.lastInteraction = performance.now();
        const p = this._localPoint(e);
        const before = this.screenToGround(p.x, p.y);
        const factor = Math.exp(e.deltaY * 0.0011);
        this.camera.dist = $.clamp(this.camera.dist * factor, 12, 95);
        this.goal.dist = this.camera.dist;
        this.fly = null;
        if (before) {
          const after = this.screenToGround(p.x, p.y);
          if (after) {
            this.camera.tx += before.x - after.x;
            this.camera.tz += before.z - after.z;
            this.goal.tx = this.camera.tx;
            this.goal.tz = this.camera.tz;
          }
        }
      }

      zoom(delta) {
        this.camera.dist = $.clamp(this.camera.dist + delta, 12, 95);
        this.goal.dist = this.camera.dist;
      }

      resetCamera() {
        const c = this.city.camera || { yaw: 0.5, pitch: 0.3, dist: 40 };
        this.fly = {
          from: Object.assign({}, this.camera),
          to: { yaw: c.yaw, pitch: c.pitch, dist: c.dist, tx: 0, ty: 1.4, tz: 0 },
          t: 0,
          dur: 0.6,
        };
      }

      focusElement(el) {
        if (!el) return;
        const c = this.city.camera || { yaw: 0.5, pitch: 0.3, dist: 40 };
        this.fly = {
          from: Object.assign({}, this.camera),
          to: { yaw: c.yaw, pitch: Math.min(0.42, c.pitch + 0.05), dist: Math.max(16, c.dist * 0.72), tx: el.x, ty: 1.4, tz: el.z },
          t: 0,
          dur: 0.65,
        };
      }

      snapshot() {
        try { return this.canvas.toDataURL('image/png'); } catch (err) { console.error('[MemoSphere] snapshot failed', err); return null; }
      }
    }

    // Object drawing methods are defined below on the prototype so this file
    // stays readable: geometry, people, weather, and light all live together.
