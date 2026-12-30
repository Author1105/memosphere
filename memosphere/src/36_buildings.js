    SceneRenderer.prototype.roofColor = function roofColor() {
      if (this.city.buildings === 'redRoof') return '#a94e3f';
      if (this.city.buildings === 'snow') return '#69747e';
      if (this.city.buildings === 'glass') return '#48545f';
      return this.city.palette.roof;
    };

    SceneRenderer.prototype.wallColor = function wallColor(el) {
      return el.color || this.city.palette.wall;
    };

    SceneRenderer.prototype.drawGlassTower = function drawGlassTower(el) {
      const s = el.scale || 1;
      const dim = DIM.glassTower;
      const h = dim.h * s * (0.88 + (el.variant % 3) * 0.1);
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const glass = $.mix(wall, '#5d8fa3', 0.58);
      const podium = this.addBox(el, el.x, 0, el.z, w * 1.35, 1.5, d * 1.35, $.shade(wall, -0.16), { rows: 2, cols: 4, windows: true, top: true });
      const shaft = this.addBox(el, el.x, 1.5, el.z, w, h, d, glass, {
        glass: true, glassRows: 9, glassCols: 5, outline: true, top: false,
        windowAlpha: 0.92,
      });
      const topY = 1.5 + h;
      const crown = this.addBox(el, el.x, topY, el.z, w * 0.72, 0.9 * s, d * 0.72, $.shade(glass, -0.12), { windows: false, top: true });
      this.addBox(el, el.x, topY + 0.9 * s, el.z, w * 0.42, 0.5 * s, d * 0.42, $.shade(wall, 0.12), { windows: false, top: true });
      const spireTop = topY + 1.4 * s + 2.2 * s;
      this.addLine({ x: el.x, y: topY + 1.4 * s, z: el.z }, { x: el.x, y: spireTop, z: el.z }, '#c4d4d9', 1.1, { elemId: el.id, noHit: true });
      this.addEllipse(el.x, spireTop, el.z, 0.09, 0.09, '#ffb27a', { elemId: el.id, alpha: 0.9 });
      if (this.night > 0.35) {
        this.addEllipse(el.x, topY + 0.4, el.z, w * 0.8, 0.38, 'rgba(255,212,138,.18)', { elemId: el.id, alpha: 0.7 });
        this.addTextSprite(el.x, topY + 1.9, el.z, el.name || '云顶', 'rgba(255,230,176,.78)', 10, { elemId: el.id });
      }
      // Rooftop garden for a human detail.
      this.addSprite(el.x + w * 0.28, topY + 1.25, el.z + d * 0.2, 0.75, 0.65, (g, cx, bottom, sw, sh) => {
        g.fillStyle = this.city.palette.nature;
        g.beginPath();
        g.arc(cx, bottom - sh * 0.4, sw * 0.34, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#526b45';
        g.fillRect(cx - sw * 0.25, bottom - sh * 0.2, sw * 0.5, sh * 0.2);
      }, { elemId: el.id, alpha: 0.9 });
      return shaft;
    };

    SceneRenderer.prototype.drawTower = function drawTower(el) {
      const s = el.scale || 1;
      const dim = DIM.tower;
      const h = dim.h * s * (0.84 + (el.variant % 3) * 0.1);
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      this.addBox(el, el.x, 0, el.z, w * 1.45, 1.2, d * 1.45, $.shade(wall, -0.2), { rows: 1, cols: 3, windows: false, top: true });
      this.addBox(el, el.x, 1.2, el.z, w, h * 0.68, d, $.mix(wall, '#9aa9ae', 0.32), { rows: 5, cols: 4, top: false });
      const midY = 1.2 + h * 0.68;
      this.addBox(el, el.x, midY, el.z, w * 1.16, 0.34, d * 1.16, '#d2b47a', { windows: false, top: true });
      this.addBox(el, el.x, midY + 0.34, el.z, w * 0.76, h * 0.25, d * 0.76, $.mix(wall, '#718b98', 0.35), { rows: 3, cols: 3, top: false });
      const topY = midY + 0.34 + h * 0.25;
      this.addBox(el, el.x, topY, el.z, w * 0.46, h * 0.12, d * 0.46, '#d9c18e', { windows: false, top: true });
      this.addLine({ x: el.x, y: topY + h * 0.12, z: el.z }, { x: el.x, y: topY + h * 0.12 + 2.6 * s, z: el.z }, '#b8c6ca', 1.1, { elemId: el.id, noHit: true });
      this.addEllipse(el.x, topY + h * 0.12 + 2.6 * s, el.z, 0.09, 0.09, '#ffb27a', { elemId: el.id });
      this.addTextSprite(el.x, topY + 0.8, el.z, el.name || '城市高塔', 'rgba(255,233,190,.8)', 10, { elemId: el.id });
    };

    SceneRenderer.prototype.drawHouse = function drawHouse(el) {
      const s = el.scale || 1;
      const dim = DIM.house;
      const two = el.variant === 2;
      const h = dim.h * s * (two ? 1.36 : 1);
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const roof = this.roofColor();
      this.addBox(el, el.x, 0.02, el.z, w, h, d, wall, {
        rows: two ? 3 : 2, cols: two ? 3 : 3, door: true, doorColor: '#4a3b30',
        windowAlpha: 0.88,
      });
      this.addPitchedRoof(el, el.x, h, el.z, w, d, el.rotation || 0, roof, 1.15 * s, {
        wallColor: wall, upturned: this.city.style === 'canal' || this.city.style === 'lake', tiles: 8,
      });
      const topY = h + 1.15 * s;
      if (el.variant === 1) {
        this.addBox(el, el.x + w * 0.3, topY - 0.7 * s, el.z - d * 0.1, 0.38 * s, 1.1 * s, 0.38 * s, '#7e6752', { windows: false });
      }
      // A warm doorway light.
      if (this.night > 0.24) {
        this.addSprite(el.x, 1.55 * s, el.z + d / 2 + 0.04, 0.38, 0.42, (g, cx, bottom, sw, sh) => {
          const grad = g.createRadialGradient(cx, bottom - sh * 0.3, 1, cx, bottom - sh * 0.3, sh);
          grad.addColorStop(0, 'rgba(255,221,145,.5)');
          grad.addColorStop(1, 'rgba(255,221,145,0)');
          g.fillStyle = grad;
          g.fillRect(cx - sh, bottom - sh * 1.3, sh * 2, sh * 1.4);
        }, { elemId: el.id, alpha: 0.8 });
      }
      return el;
    };

    SceneRenderer.prototype.drawShop = function drawShop(el) {
      const s = el.scale || 1;
      const dim = DIM.shop;
      const h = dim.h * s;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const roof = this.roofColor();
      const accent = this.city.palette.accent;
      this.addBox(el, el.x, 0.02, el.z, w, h, d, wall, {
        rows: 1, cols: 2, door: true, doorColor: '#5a4433', windowAlpha: 0.9,
      });
      this.addPitchedRoof(el, el.x, h, el.z, w, d, el.rotation || 0, roof, 0.85 * s, { wallColor: wall, tiles: 7 });
      const frontZ = d / 2 + 0.04;
      // Striped awning.
      const stripes = 5;
      for (let i = 0; i < stripes; i += 1) {
        const x0 = -w * 0.44 + (i / stripes) * w * 0.88;
        const x1 = -w * 0.44 + ((i + 1) / stripes) * w * 0.88;
        const p = [
          this._point(el.x, el.z, el.rotation || 0, x0, h - 0.24 * s, frontZ),
          this._point(el.x, el.z, el.rotation || 0, x1, h - 0.24 * s, frontZ),
          this._point(el.x, el.z, el.rotation || 0, x1, h - 0.62 * s, frontZ + 0.9 * s),
          this._point(el.x, el.z, el.rotation || 0, x0, h - 0.62 * s, frontZ + 0.9 * s),
        ];
        this.addPoly(p, i % 2 ? '#efe1c6' : accent, { alpha: 0.9, elemId: el.id, stroke: 'rgba(40,30,20,.16)', lineWidth: 0.4 });
      }
      // Hanging sign, brought forward so it reads against the awning.
      const sign = el.name || (el.variant % 2 ? '茶铺' : '小馆');
      const signSpot = this._point(el.x, el.z, el.rotation || 0, 0, 0, frontZ + 0.68 * s);
      this.addBox(el, signSpot.x, h + 0.18 * s, signSpot.z, 1.55 * s, 0.42 * s, 0.09, '#3e3329', { rotation: el.rotation || 0, windows: false, outline: false });
      this.addTextSprite(signSpot.x, h + 0.4 * s, signSpot.z + 0.06, sign, '#f6dfb3', 11, { elemId: el.id });
      this.addBox(el, el.x - w * 0.42, 0.02, el.z + d * 0.2, 0.9 * s, 0.48 * s, 0.9 * s, '#7c5b41', { windows: false });
      this.addBox(el, el.x - w * 0.42, 0.02, el.z + d * 0.2 + 1.0 * s, 0.65 * s, 0.42 * s, 0.65 * s, '#8f6d4e', { windows: false });
      if (this.night > 0.2) {
        this.addEllipse(el.x, 0.06, el.z + d * 0.2 + 1.0 * s, 0.7 * s, 0.4 * s, 'rgba(255,214,145,.12)', { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawPagoda = function drawPagoda(el) {
      const s = el.scale || 1;
      const dim = DIM.pagoda;
      const baseH = 0.5 * s;
      const body = this.city.buildings === 'redRoof' ? '#d8c8ae' : this.city.palette.wall;
      const roof = this.roofColor();
      this.addBox(el, el.x, 0, el.z, dim.w * 1.3 * s, baseH, dim.d * 1.3 * s, '#b4aa96', { windows: false, top: true });
      let y = baseH;
      let tw = dim.w * s;
      const tiers = 5;
      const tierH = (dim.h * s) / tiers;
      for (let i = 0; i < tiers; i += 1) {
        this.addBox(el, el.x, y, el.z, tw, tierH, tw, body, { rows: 1, cols: 2, windows: i < 2, door: i === 0, outline: true });
        const roofH = tierH * 0.62;
        this.addPitchedRoof(el, el.x, y + tierH, el.z, tw, tw, el.rotation || 0, roof, roofH, {
          wallColor: body, upturned: true, tiles: 4, overhang: 0.5 * s,
        });
        y += tierH + roofH * 0.62;
        tw *= 0.84;
      }
      this.addLine({ x: el.x, y, z: el.z }, { x: el.x, y: y + 1.8 * s, z: el.z }, '#c9b77f', 1.4, { elemId: el.id, noHit: true });
      this.addEllipse(el.x, y + 1.9 * s, el.z, 0.18 * s, 0.24 * s, '#e8c87e', { elemId: el.id, glow: 'rgba(255,216,140,.5)' });
      if (this.night > 0.2) {
        for (let i = 0; i < 3; i += 1) {
          this.addEllipse(el.x + (i - 1) * tw * 0.9, y - 1.1, el.z + tw * 0.3, 0.1, 0.14, 'rgba(255,198,108,.8)', { elemId: el.id });
        }
      }
      this.addTextSprite(el.x, y + 2.6 * s, el.z, el.name || '古塔', 'rgba(255,240,206,.9)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawTemple = function drawTemple(el) {
      const s = el.scale || 1;
      const dim = DIM.temple;
      const wall = el.color || this.city.palette.accent;
      const gold = '#c9a45d';
      const w = dim.w * s;
      const d = dim.d * s;
      this.addBox(el, el.x, 0, el.z, w * 1.24, 0.55 * s, d * 1.24, '#b7ab96', { windows: false, top: true });
      this.addBox(el, el.x, 0.55, el.z, w, 2.35 * s, d, wall, { rows: 2, cols: 3, door: true, doorColor: '#51352a', outline: true });
      // Veranda pillars.
      for (let i = -2; i <= 2; i += 1) {
        this.addBox(el, el.x, 0.55, el.z + d / 2 + 0.45, 0.16 * s, 2.2 * s, 0.16 * s, '#6f2e28', { windows: false });
      }
      this.addPitchedRoof(el, el.x, 2.9 * s, el.z, w * 1.16, d * 1.16, el.rotation || 0, gold, 1.3 * s, {
        wallColor: wall, upturned: true, tiles: 9, overhang: 0.8 * s,
      });
      this.addBox(el, el.x, 3.85 * s, el.z, w * 0.62, 0.42 * s, d * 0.5, '#7f3430', { windows: false, top: false });
      this.addPitchedRoof(el, el.x, 4.27 * s, el.z, w * 0.72, d * 0.6, el.rotation || 0, gold, 0.8 * s, { wallColor: wall, upturned: true, tiles: 6 });
      this.addLine({ x: el.x - 2.1 * s, y: 0.55, z: el.z + d / 2 + 1.25 }, { x: el.x - 2.1 * s, y: 0.55, z: el.z + d / 2 + 2.1 }, '#8b8172', 2.2, { elemId: el.id, noHit: true });
      this.addTextSprite(el.x, 5.2 * s, el.z + d * 0.3, el.name || '殿宇', 'rgba(255,231,178,.92)', 12, { elemId: el.id });
    };

    SceneRenderer.prototype.drawCourtyard = function drawCourtyard(el) {
      const s = el.scale || 1;
      const dim = DIM.courtyard;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.city.palette.wall;
      const roof = this.roofColor();
      const rot = el.rotation || 0;
      // Four low walls.
      this.addBox(el, el.x, 0, el.z - d / 2, w, 1.55 * s, 0.28 * s, wall, { windows: false, top: true });
      this.addBox(el, el.x, 0, el.z + d / 2, w, 1.55 * s, 0.28 * s, wall, { windows: false, top: true });
      this.addBox(el, el.x - w / 2, 0, el.z, 0.28 * s, 1.55 * s, d, wall, { windows: false, top: true });
      this.addBox(el, el.x + w / 2, 0, el.z, 0.28 * s, 1.55 * s, d, wall, { windows: false, top: true });
      // Inner hall.
      this.addBox(el, el.x, 0.02, el.z - d * 0.12, w * 0.62, 2.6 * s, d * 0.46, wall, { rows: 2, cols: 3, door: true, doorColor: '#4a3528' });
      this.addPitchedRoof(el, el.x, 2.62 * s, el.z - d * 0.12, w * 0.62, d * 0.46, rot, roof, 0.9 * s, { wallColor: wall, tiles: 7 });
      // Gate.
      this.addBox(el, el.x, 0, el.z + d / 2, 2.2 * s, 2.1 * s, 0.38 * s, '#7d3d32', { windows: false, door: true, doorColor: '#3f2a22' });
      this.addPitchedRoof(el, el.x, 2.1 * s, el.z + d / 2, 2.4 * s, 0.7 * s, rot, roof, 0.5 * s, { wallColor: wall, upturned: true, tiles: 4 });
      // Stone path.
      this._fillWorldPoly([
        this._point(el.x, el.z, rot, -0.75, 0.02, d * 0.15),
        this._point(el.x, el.z, rot, 0.75, 0.02, d * 0.15),
        this._point(el.x, el.z, rot, 0.75, 0.02, d * 0.5),
        this._point(el.x, el.z, rot, -0.75, 0.02, d * 0.5),
      ], 'rgba(225,214,190,.55)', 0.7);
      this.addTextSprite(el.x, 2.2 * s, el.z + d / 2 + 0.2, el.name || '院落', 'rgba(255,226,170,.9)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawDome = function drawDome(el) {
      const s = el.scale || 1;
      const dim = DIM.dome;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const dome = this.city.buildings === 'snow' ? '#7a8b92' : '#7d9b8e';
      this.addBox(el, el.x, 0, el.z, w, 2.8 * s, d, wall, { rows: 2, cols: 3, door: true, doorColor: '#4c3729', outline: true });
      const baseY = 2.8 * s;
      this.addEllipse(el.x, baseY + 0.2 * s, el.z, w * 0.62, w * 0.3, $.shade(dome, -0.16), { elemId: el.id });
      this.addEllipse(el.x, baseY + 0.65 * s, el.z, w * 0.55, w * 0.42, dome, { elemId: el.id, stroke: 'rgba(20,25,30,.2)' });
      this.addEllipse(el.x, baseY + 1.12 * s, el.z, w * 0.38, w * 0.36, $.shade(dome, 0.1), { elemId: el.id });
      this.addEllipse(el.x, baseY + 1.5 * s, el.z, w * 0.18, w * 0.3, $.shade(dome, 0.18), { elemId: el.id });
      this.addLine({ x: el.x, y: baseY + 1.7 * s, z: el.z }, { x: el.x, y: baseY + 2.5 * s, z: el.z }, '#d8c18a', 1.1, { elemId: el.id, noHit: true });
      this.addLine({ x: el.x - 0.28 * s, y: baseY + 2.1 * s, z: el.z }, { x: el.x + 0.28 * s, y: baseY + 2.1 * s, z: el.z }, '#d8c18a', 1.1, { elemId: el.id, noHit: true });
      this.addEllipse(el.x, baseY + 2.55 * s, el.z, 0.08, 0.08, '#e8c87e', { elemId: el.id });
      this.addTextSprite(el.x, baseY + 1.9 * s, el.z + d * 0.3, el.name || '穹顶', 'rgba(255,236,194,.9)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawLighthouse = function drawLighthouse(el) {
      const s = el.scale || 1;
      const dim = DIM.lighthouse;
      const w = dim.w * s;
      const h = dim.h * s;
      const wall = el.color || '#e9e1d2';
      const red = '#b64f3e';
      this.addBox(el, el.x, 0, el.z, w * 1.7, 0.7, w * 1.7, '#8f8875', { windows: false });
      const bands = 5;
      for (let i = 0; i < bands; i += 1) {
        const bw = w * (1.45 - i * 0.2);
        this.addBox(el, el.x, 0.7 + i * (h / bands), el.z, bw, h / bands, bw, i % 2 ? wall : red, { windows: false, outline: true });
      }
      const top = 0.7 + h;
      this.addBox(el, el.x, top, el.z, w * 0.95, 0.22, w * 0.95, '#4f5555', { windows: false });
      this.addBox(el, el.x, top + 0.22, el.z, w * 0.7, 0.7 * s, w * 0.7, '#f2c479', { windows: false, outline: true });
      this.addPitchedRoof(el, el.x, top + 0.92 * s, el.z, w * 0.82, w * 0.82, el.rotation || 0, '#6d4b3c', 0.5 * s, { tiles: 4 });
      this.addEllipse(el.x, top + 0.58 * s, el.z, 0.2 * s, 0.2 * s, '#ffe0a0', { elemId: el.id, glow: 'rgba(255,220,150,.9)' });
      if (this.night > 0.25) {
        const beam = [
          { x: el.x, y: top + 0.58, z: el.z },
          { x: el.x + 9, y: top + 1.8, z: el.z + 2.5 },
          { x: el.x + 9, y: top + 0.2, z: el.z + 2.5 },
        ];
        this.addPoly(beam, 'rgba(255,225,165,.09)', { alpha: 0.85, elemId: el.id, noHit: true });
        const beam2 = [
          { x: el.x, y: top + 0.58, z: el.z },
          { x: el.x - 8, y: top + 1.5, z: el.z - 3.5 },
          { x: el.x - 8, y: top + 0.2, z: el.z - 3.5 },
        ];
        this.addPoly(beam2, 'rgba(255,225,165,.06)', { alpha: 0.65, elemId: el.id, noHit: true });
      }
      this.addTextSprite(el.x, top + 1.5 * s, el.z, el.name || '灯塔', 'rgba(255,236,194,.9)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawWall = function drawWall(el) {
      const s = el.scale || 1;
      const dim = DIM.wall;
      const w = dim.w * s;
      const h = dim.h * s;
      const d = dim.d * s;
      const rot = el.rotation || 0;
      const stone = el.color ? $.mix(el.color, '#a99b83', 0.4) : '#9d907a';
      this.addBox(el, el.x, 0, el.z, w, h, d, stone, { windows: false, outline: true });
      for (let i = -5; i <= 5; i += 1) {
        const lx = i * (w / 11);
        this.addBox(el, this._point(el.x, el.z, rot, lx, 0, 0).x, h, this._point(el.x, el.z, rot, lx, 0, 0).z, w / 16, 0.55 * s, d * 1.05, $.shade(stone, -0.1), { rotation: rot, windows: false });
      }
      // Gate tower.
      this.addBox(el, el.x, 0, el.z, w * 0.16, h * 1.55, d * 1.2, $.shade(stone, -0.12), { rows: 2, cols: 2, windows: true });
      this.addPitchedRoof(el, el.x, h * 1.55, el.z, w * 0.2, d * 1.3, rot, this.roofColor(), 0.8 * s, { wallColor: stone, upturned: true, tiles: 5 });
      this.addTextSprite(el.x, h * 2.5, el.z, el.name || '城墙', 'rgba(255,232,184,.88)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawBridge = function drawBridge(el) {
      const s = el.scale || 1;
      const dim = DIM.bridge;
      const w = dim.w * s;
      const d = dim.d * s;
      const rot = el.rotation || 0;
      const stone = el.color ? $.mix(el.color, '#c4bbaa', 0.4) : '#b7ad9a';
      this.addBox(el, el.x, 0.95, el.z, w, 0.36, d, stone, { windows: false, outline: true });
      // Arch supports.
      for (let i = -1; i <= 1; i += 1) {
        const lx = i * w * 0.3;
        const p = this._point(el.x, el.z, rot, lx, 0, 0);
        this.addBox(el, p.x, 0, p.z, 0.65 * s, 1.15, d * 1.02, $.shade(stone, -0.14), { rotation: rot, windows: false });
      }
      // Railings.
      this.addBox(el, this._point(el.x, el.z, rot, 0, 0, d / 2).x, 1.3, this._point(el.x, el.z, rot, 0, 0, d / 2).z, w, 0.7, 0.16, $.shade(stone, 0.14), { rotation: rot, windows: false, outline: false });
      this.addBox(el, this._point(el.x, el.z, rot, 0, 0, -d / 2).x, 1.3, this._point(el.x, el.z, rot, 0, 0, -d / 2).z, w, 0.7, 0.16, $.shade(stone, 0.14), { rotation: rot, windows: false, outline: false });
      for (let i = -4; i <= 4; i += 1) {
        const lx = i * (w / 9);
        const p = this._point(el.x, el.z, rot, lx, 0, d / 2);
        this.addBox(el, p.x, 1.3, p.z, 0.16, 0.95, 0.2, $.shade(stone, -0.2), { rotation: rot, windows: false });
      }
      this.addTextSprite(el.x, 2.25 * s, el.z, el.name || '石桥', 'rgba(255,235,196,.88)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawStiltHouse = function drawStiltHouse(el) {
      const s = el.scale || 1;
      const dim = DIM.stiltHouse;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const wood = '#7a5d43';
      const rot = el.rotation || 0;
      for (let i = -1; i <= 1; i += 2) {
        for (let j = -1; j <= 1; j += 2) {
          const p = this._point(el.x, el.z, rot, i * w * 0.4, 0, j * d * 0.36);
          this.addBox(el, p.x, 0, p.z, 0.18 * s, 1.45 * s, 0.18 * s, wood, { rotation: rot, windows: false, outline: false });
        }
      }
      this.addBox(el, el.x, 1.4 * s, el.z, w, 0.18 * s, d, wood, { windows: false });
      this.addBox(el, el.x, 1.58 * s, el.z, w * 0.88, 2.2 * s, d * 0.82, wall, { rows: 2, cols: 2, door: true, doorColor: '#4e392c' });
      this.addPitchedRoof(el, el.x, 3.78 * s, el.z, w * 0.9, d * 0.86, rot, this.roofColor(), 0.9 * s, { wallColor: wall, upturned: true, tiles: 6 });
      // Balcony rail.
      const bz = d * 0.48;
      this.addBox(el, this._point(el.x, el.z, rot, 0, 0, bz).x, 1.58 * s, this._point(el.x, el.z, rot, 0, 0, bz).z, w * 0.92, 0.6, 0.1, wood, { rotation: rot, windows: false, outline: false });
      this.addTextSprite(el.x, 4.9 * s, el.z, el.name || '吊脚楼', 'rgba(255,232,190,.86)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawYurt = function drawYurt(el) {
      const s = el.scale || 1;
      const dim = DIM.yurt;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = el.color || '#e9dfc9';
      this.addBox(el, el.x, 0, el.z, w, 1.15 * s, d, wall, { windows: false, outline: true });
      this.addEllipse(el.x, 1.15 * s, el.z, w * 0.55, w * 0.28, $.shade(wall, -0.12), { elemId: el.id });
      this.addEllipse(el.x, 1.42 * s, el.z, w * 0.42, w * 0.3, '#d8c8ad', { elemId: el.id });
      this.addEllipse(el.x, 1.7 * s, el.z, w * 0.24, w * 0.25, '#efe6d2', { elemId: el.id });
      this.addLine({ x: el.x, y: 1.85 * s, z: el.z }, { x: el.x, y: 2.45 * s, z: el.z }, '#8f7352', 0.8, { elemId: el.id, noHit: true });
      // Door.
      const p = this._point(el.x, el.z, el.rotation || 0, 0, 0, d / 2 + 0.02);
      this.addPoly([
        { x: p.x - 0.38 * s, y: 0.02, z: p.z }, { x: p.x + 0.38 * s, y: 0.02, z: p.z },
        { x: p.x + 0.38 * s, y: 0.95 * s, z: p.z }, { x: p.x - 0.38 * s, y: 0.95 * s, z: p.z },
      ], '#6b4d38', { elemId: el.id });
      this.addTextSprite(el.x, 2.2 * s, el.z, el.name || '毡房', 'rgba(255,233,188,.88)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawStation = function drawStation(el) {
      const s = el.scale || 1;
      const dim = DIM.station;
      const w = dim.w * s;
      const h = dim.h * s;
      const d = dim.d * s;
      const rot = el.rotation || 0;
      const wall = el.color || '#d9c9b5';
      const roof = this.city.palette.roof;
      // Low platform and the station hall.
      this.addBox(el, el.x, 0, el.z, w * 1.16, 0.4 * s, d * 1.12, '#a9a196', { windows: false, top: true });
      this.addBox(el, el.x, 0.4 * s, el.z, w, h, d, wall, { rows: 2, cols: 5, door: true, doorColor: '#554033', windowAlpha: 0.9 });
      this.addPitchedRoof(el, el.x, 0.4 * s + h, el.z, w, d, rot, roof, 1.35 * s, {
        wallColor: wall, upturned: false, tiles: 10, overhang: 0.5 * s,
      });
      // A snow cap on the roof: two translucent white quads just above the tiles.
      const ridgeY = 0.4 * s + h + 1.35 * s;
      const hw = w / 2 + 0.5 * s;
      const hd = d / 2 + 0.5 * s;
      const p = (lx, y, lz) => this._point(el.x, el.z, rot, lx, y, lz);
      this.addPoly([p(-hw, ridgeY + 0.02, 0.02), p(hw, ridgeY + 0.02, 0.02), p(hw, 0.4 * s + h + 0.05, hd), p(-hw, 0.4 * s + h + 0.05, hd)], 'rgba(246,250,252,.72)', { elemId: el.id, alpha: 0.85 });
      this.addPoly([p(hw, ridgeY + 0.02, 0.02), p(-hw, ridgeY + 0.02, 0.02), p(-hw, 0.4 * s + h + 0.05, -hd), p(hw, 0.4 * s + h + 0.05, -hd)], 'rgba(232,241,246,.62)', { elemId: el.id, alpha: 0.8 });
      // Platform canopy.
      const cz = d / 2 + 1.5 * s;
      this.addBox(el, el.x, 2.55 * s, el.z + cz, w * 0.9, 0.18 * s, 2.6 * s, $.shade(roof, -0.12), { windows: false, top: true });
      for (let i = -2; i <= 2; i += 1) {
        const px = this._point(el.x, el.z, rot, i * w * 0.17, 0, cz);
        this.addBox(el, px.x, 0, px.z, 0.12, 2.55 * s, 0.12, '#56636a', { rotation: rot, windows: false, outline: false });
      }
      // Clock and station name.
      this.addEllipse(el.x, 0.4 * s + h * 0.72, el.z + d / 2 + 0.03, 0.35 * s, 0.35 * s, '#f3ead6', { elemId: el.id, stroke: 'rgba(50,42,34,.3)' });
      this.addLine({ x: el.x, y: 0.4 * s + h * 0.72, z: el.z + d / 2 + 0.04 }, { x: el.x, y: 0.4 * s + h * 0.9, z: el.z + d / 2 + 0.04 }, '#5d4a3c', 1, { elemId: el.id, noHit: true });
      this.addLine({ x: el.x, y: 0.4 * s + h * 0.72, z: el.z + d / 2 + 0.04 }, { x: el.x + 0.18 * s, y: 0.4 * s + h * 0.72, z: el.z + d / 2 + 0.04 }, '#5d4a3c', 1, { elemId: el.id, noHit: true });
      const nameSpot = this._point(el.x, el.z, rot, 0, 0, d / 2 + 0.08);
      this.addBox(el, nameSpot.x, 0.4 * s + h + 0.18 * s, nameSpot.z, 3.0 * s, 0.55 * s, 0.12, '#3f4e57', { rotation: rot, windows: false, outline: false });
      this.addTextSprite(nameSpot.x, 0.4 * s + h + 0.46 * s, nameSpot.z + 0.06, el.name || '漠河站', '#f6e3ba', 15, { elemId: el.id });
      // Snow banks at the foot of the platform.
      for (let i = -2; i <= 2; i += 1) {
        this.addSprite(el.x + i * 2.3 * s, 0.08, el.z + d / 2 + 2.1 * s, 2.2 * s, 0.45 * s, (g, cx, bottom, sw, sh) => {
          g.fillStyle = 'rgba(245,250,253,.84)';
          g.beginPath();
          g.ellipse(cx, bottom - sh * 0.25, sw * 0.5, sh * 0.36, 0, 0, Math.PI * 2);
          g.fill();
        }, { elemId: el.id, alpha: 0.85 });
      }
      if (this.night > 0.15) {
        const pWarm = this._point(el.x, el.z, rot, 0, 0, d / 2 + 0.06);
        this.addEllipse(pWarm.x, 1.4, pWarm.z, 1.6 * s, 0.45 * s, 'rgba(255,194,100,.16)', { elemId: el.id, alpha: 0.8 });
      }
    };

    SceneRenderer.prototype.drawPalace = function drawPalace(el) {
      const s = el.scale || 1;
      const dim = DIM.palace;
      const w = dim.w * s;
      const d = dim.d * s;
      const white = el.color || '#efe8d8';
      const red = '#8d3b2e';
      const gold = '#c6a15b';
      this.addBox(el, el.x, 0, el.z, w * 1.25, 0.8 * s, d * 1.2, '#a99a82', { windows: false, top: true });
      this.addBox(el, el.x, 0.8, el.z, w, 2.6 * s, d, white, { rows: 3, cols: 4, windows: true, outline: true });
      this.addBox(el, el.x, 3.4 * s, el.z, w * 0.92, 2.2 * s, d * 0.9, red, { rows: 2, cols: 3, windows: true });
      this.addPitchedRoof(el, el.x, 5.6 * s, el.z, w * 0.98, d * 0.96, el.rotation || 0, gold, 1.0 * s, { wallColor: red, upturned: true, tiles: 8 });
      this.addBox(el, el.x, 6.6 * s, el.z, w * 0.58, 1.7 * s, d * 0.56, white, { rows: 2, cols: 2, windows: true });
      this.addPitchedRoof(el, el.x, 8.3 * s, el.z, w * 0.64, d * 0.62, el.rotation || 0, gold, 1.1 * s, { wallColor: red, upturned: true, tiles: 7 });
      this.addLine({ x: el.x, y: 9.4 * s, z: el.z }, { x: el.x, y: 10.2 * s, z: el.z }, '#e0bf79', 1.3, { elemId: el.id, noHit: true });
      // Prayer flags.
      for (let i = 0; i < 6; i += 1) {
        const x = el.x - 3.4 * s + i * 1.3 * s;
        const z = el.z + d * 0.7;
        this.addLine({ x, y: 2.4 * s, z }, { x, y: 3.2 * s, z }, '#d9c7a2', 0.6, { alpha: 0.6, elemId: el.id, noHit: true });
        this.addPoly([
          { x, y: 3.0 * s, z }, { x: x + 0.65 * s, y: 3.0 * s, z },
          { x: x + 0.65 * s, y: 2.5 * s, z }, { x, y: 2.5 * s, z },
        ], ['#b54e42', '#d9b057', '#4e7b78', '#e7e1d0', '#7c5c8c', '#b54e42'][i], { elemId: el.id, alpha: 0.8 });
      }
      this.addTextSprite(el.x, 11.0 * s, el.z, el.name || '宫殿', 'rgba(255,240,205,.92)', 12, { elemId: el.id });
    };

    SceneRenderer.prototype.drawArch = function drawArch(el) {
      const s = el.scale || 1;
      const dim = DIM.arch;
      const w = dim.w * s;
      const h = dim.h * s;
      const d = dim.d * s;
      const rot = el.rotation || 0;
      const stone = '#c5b89f';
      this.addBox(el, this._point(el.x, el.z, rot, -w * 0.38, 0, 0).x, 0, this._point(el.x, el.z, rot, -w * 0.38, 0, 0).z, 0.65 * s, h * 0.7, d, stone, { rotation: rot, windows: false });
      this.addBox(el, this._point(el.x, el.z, rot, w * 0.38, 0, 0).x, 0, this._point(el.x, el.z, rot, w * 0.38, 0, 0).z, 0.65 * s, h * 0.7, d, stone, { rotation: rot, windows: false });
      this.addBox(el, el.x, h * 0.7, el.z, w * 0.9, 1.0 * s, d, '#9e927b', { rotation: rot, windows: false });
      this.addPitchedRoof(el, el.x, h * 0.7 + 1.0 * s, el.z, w * 0.95, d * 1.2, rot, '#8f6a48', 0.7 * s, { wallColor: stone, upturned: true, tiles: 6 });
      this.addTextSprite(el.x, h * 0.7 + 0.5, el.z + d / 2 + 0.05, el.name || '牌坊', 'rgba(255,231,180,.9)', 12, { elemId: el.id });
    };

    SceneRenderer.prototype.drawKarst = function drawKarst(el) {
      const s = el.scale || 1;
      const dim = DIM.karst;
      const rock = $.mix(this.city.palette.nature, '#8e9c7e', 0.45);
      const rot = el.rotation || 0;
      for (let i = 0; i < 3; i += 1) {
        const off = (i - 1) * dim.w * 0.62 * s;
        const p = this._point(el.x, el.z, rot, off, 0, i === 1 ? -0.4 : 0.4);
        const w = dim.w * s * (i === 1 ? 0.95 : 0.7);
        const h = dim.h * s * (i === 1 ? 1 : 0.72);
        this.addBox(el, p.x, 0, p.z, w, h, w * 0.8, rock, { windows: false, outline: true, rotation: rot + i * 0.4 });
        this.addSprite(p.x, h * 0.72, p.z, w * 1.3, h * 0.34, (g, cx, bottom, sw, sh) => {
          g.fillStyle = this.city.palette.nature;
          g.beginPath();
          g.ellipse(cx, bottom - sh * 0.2, sw * 0.45, sh * 0.3, 0, 0, Math.PI * 2);
          g.fill();
        }, { elemId: el.id, alpha: 0.88 });
      }
      this.addEllipse(el.x, 0.25, el.z, dim.w * 0.8 * s, 0.35 * s, 'rgba(80,110,80,.22)', { elemId: el.id });
      this.addTextSprite(el.x, dim.h * s * 0.9, el.z, el.name || '青山', 'rgba(255,240,206,.88)', 11, { elemId: el.id });
    };
