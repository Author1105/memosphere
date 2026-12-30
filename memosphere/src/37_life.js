    SceneRenderer.prototype.drawTree = function drawTree(el) {
      const s = el.scale || 1;
      const dim = DIM.tree;
      const trunkH = 1.75 * s;
      const leaf = el.color || this.city.palette.nature;
      const autumn = this.city.id === 'beijing' && (el.variant === 3);
      const c1 = autumn ? '#b8743f' : leaf;
      const c2 = autumn ? '#d19a54' : $.shade(leaf, 0.14);
      const c3 = $.shade(leaf, -0.16);
      this.addBox(el, el.x, 0, el.z, 0.24 * s, trunkH, 0.24 * s, '#6d513d', { windows: false, outline: false });
      this.addSprite(el.x, trunkH, el.z, dim.w * 3.0 * s, 2.8 * s, (g, cx, bottom, w, h) => {
        const sway = Math.sin(this.clock * 0.7 + $.hash(el.id) % 7) * w * 0.03;
        g.fillStyle = c3;
        g.beginPath();
        g.ellipse(cx - w * 0.17 + sway, bottom - h * 0.38, w * 0.33, h * 0.32, -0.3, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.ellipse(cx + w * 0.17 + sway, bottom - h * 0.3, w * 0.32, h * 0.29, 0.2, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = c1;
        g.beginPath();
        g.ellipse(cx + sway, bottom - h * 0.55, w * 0.36, h * 0.38, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = c2;
        g.beginPath();
        g.ellipse(cx - w * 0.08 + sway, bottom - h * 0.68, w * 0.22, h * 0.22, -0.2, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
      if (el.variant === 1) {
        // A tiny bench beneath the tree.
        this.addBox(el, el.x + 1.1 * s, 0, el.z + 0.3, 0.6, 0.4, 0.35, '#7c6249', { windows: false });
      }
    };

    SceneRenderer.prototype.drawPine = function drawPine(el) {
      const s = el.scale || 1;
      const leaf = el.color || this.city.palette.nature;
      const h = 4.8 * s;
      this.addBox(el, el.x, 0, el.z, 0.24 * s, h * 0.34, 0.24 * s, '#5f4a38', { windows: false, outline: false });
      for (let i = 0; i < 4; i += 1) {
        const baseY = h * (0.2 + i * 0.19);
        const w = (2.5 - i * 0.42) * s;
        const ph = (1.55 - i * 0.16) * s;
        const col = i % 2 ? $.shade(leaf, -0.1) : leaf;
        this.addSprite(el.x, baseY, el.z, w, ph, (g, cx, bottom, sw, sh) => {
          g.fillStyle = col;
          g.beginPath();
          g.moveTo(cx, bottom - sh);
          g.lineTo(cx + sw / 2, bottom);
          g.quadraticCurveTo(cx, bottom - sh * 0.2, cx - sw / 2, bottom);
          g.closePath();
          g.fill();
          if (this.city.terrain === 'snow' || this.weather === 'snow') {
            g.fillStyle = 'rgba(246,251,254,' + (0.48 + i * 0.08) + ')';
            g.beginPath();
            g.moveTo(cx, bottom - sh);
            g.lineTo(cx + sw * 0.18, bottom - sh * 0.54);
            g.lineTo(cx - sw * 0.18, bottom - sh * 0.54);
            g.closePath();
            g.fill();
          }
        }, { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawWillow = function drawWillow(el) {
      const s = el.scale || 1;
      const leaf = el.color || this.city.palette.nature;
      const h = 4.0 * s;
      this.addBox(el, el.x, 0, el.z, 0.26 * s, h * 0.52, 0.26 * s, '#6d513d', { windows: false, outline: false });
      this.addSprite(el.x, h * 0.46, el.z, 3.1 * s, 2.2 * s, (g, cx, bottom, w, sh) => {
        g.fillStyle = $.shade(leaf, 0.08);
        g.beginPath();
        g.ellipse(cx, bottom - sh * 0.58, w * 0.44, sh * 0.4, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = $.shade(leaf, -0.12);
        g.beginPath();
        g.ellipse(cx - w * 0.2, bottom - sh * 0.55, w * 0.24, sh * 0.34, -0.25, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
      const topY = h * 0.98;
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        const ex = el.x + Math.cos(a) * 1.8 * s;
        const ez = el.z + Math.sin(a) * 1.1 * s;
        this.addLine({ x: el.x + Math.cos(a) * 0.3, y: topY, z: el.z + Math.sin(a) * 0.25 }, { x: ex, y: 0.25 + (i % 3) * 0.15, z: ez }, $.shade(leaf, 0.12), 0.8, { alpha: 0.62, elemId: el.id, noHit: true });
      }
    };

    SceneRenderer.prototype.drawPalm = function drawPalm(el) {
      const s = el.scale || 1;
      const h = 5.2 * s;
      const lean = el.variant === 1 ? 0.8 : -0.5;
      for (let i = 0; i < 4; i += 1) {
        this.addBox(el, el.x + (i / 4) * lean * s, i * (h / 4), el.z, 0.28 * s, h / 4 + 0.02, 0.28 * s, i % 2 ? '#8b6b4d' : '#7a5a40', { windows: false, outline: false, rotation: el.rotation || 0 });
      }
      const topX = el.x + lean * s;
      const topY = h;
      const green = el.color || this.city.palette.nature;
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const ex = topX + Math.cos(a) * 2.1 * s;
        const ez = el.z + Math.sin(a) * 1.6 * s;
        this.addLine({ x: topX, y: topY, z: el.z }, { x: ex, y: topY - 0.7 * s + Math.abs(Math.sin(a)) * 0.35, z: ez }, i % 2 ? $.shade(green, 0.12) : green, 1.5, { alpha: 0.9, elemId: el.id, noHit: true });
      }
      this.addSprite(topX, topY - 0.8 * s, el.z, 1.8 * s, 0.8 * s, (g, cx, bottom, w, sh) => {
        g.fillStyle = green;
        g.beginPath();
        g.ellipse(cx, bottom - sh * 0.3, w * 0.5, sh * 0.3, 0, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
      for (let i = 0; i < 3; i += 1) {
        this.addEllipse(el.x + (i - 1) * 0.35, 0.35, el.z + 0.2, 0.14, 0.12, '#8a5c3a', { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawBamboo = function drawBamboo(el) {
      const s = el.scale || 1;
      const green = el.color || this.city.palette.nature;
      for (let i = 0; i < 6; i += 1) {
        const ox = (i - 2.5) * 0.24 * s;
        const oz = (i % 3 - 1) * 0.22 * s;
        const h = (3.4 + (i % 4) * 0.38) * s;
        this.addBox(el, el.x + ox, 0, el.z + oz, 0.08 * s, h, 0.08 * s, i % 2 ? '#6f8b52' : '#7c9860', { windows: false, outline: false, rotation: el.rotation || 0 });
        for (let j = 0; j < 3; j += 1) {
          this.addSprite(el.x + ox + (j % 2 ? 0.2 : -0.2) * s, h * (0.55 + j * 0.14), el.z + oz, 0.7 * s, 0.35 * s, (g, cx, bottom, w, sh) => {
            g.fillStyle = $.shade(green, 0.05 + j * 0.03);
            g.beginPath();
            g.ellipse(cx, bottom - sh * 0.4, w * 0.44, sh * 0.22, j % 2 ? 0.5 : -0.5, 0, Math.PI * 2);
            g.fill();
          }, { elemId: el.id, alpha: 0.9 });
        }
      }
    };

    SceneRenderer.prototype.drawFlower = function drawFlower(el) {
      const s = el.scale || 1;
      const colors = ['#d76f7b', '#e0a94f', '#a878b8', '#e8dfcf', '#c9574b'];
      this.addBox(el, el.x, 0, el.z, 1.15 * s, 0.22 * s, 0.9 * s, '#6c7f4b', { windows: false, outline: false });
      for (let i = 0; i < 12; i += 1) {
        const a = (i / 12) * Math.PI * 2;
        const r = (0.18 + (i % 4) * 0.09) * s;
        const x = el.x + Math.cos(a) * r;
        const z = el.z + Math.sin(a) * r * 0.75;
        const y = 0.28 + (i % 3) * 0.12;
        this.addSprite(x, y, z, 0.24 * s, 0.24 * s, (g, cx, bottom, w, sh) => {
          g.fillStyle = colors[i % colors.length];
          g.beginPath();
          g.arc(cx, bottom - sh * 0.35, w * 0.3, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#f2d780';
          g.beginPath();
          g.arc(cx, bottom - sh * 0.35, w * 0.1, 0, Math.PI * 2);
          g.fill();
        }, { elemId: el.id, alpha: 0.94 });
      }
    };

    SceneRenderer.prototype.drawRock = function drawRock(el) {
      const s = el.scale || 1;
      const stone = el.color || '#8c8d84';
      this.addBox(el, el.x, 0, el.z, 2.1 * s, 0.9 * s, 1.7 * s, stone, { rotation: (el.rotation || 0) + 0.3, windows: false, outline: true });
      this.addBox(el, el.x + 0.45 * s, 0.5 * s, el.z - 0.2 * s, 1.3 * s, 1.0 * s, 1.2 * s, $.shade(stone, 0.08), { rotation: (el.rotation || 0) - 0.4, windows: false, outline: true });
      this.addSprite(el.x - 0.3 * s, 0.8 * s, el.z, 1.2 * s, 0.6 * s, (g, cx, bottom, w, sh) => {
        g.fillStyle = 'rgba(92,120,72,.78)';
        g.beginPath();
        g.ellipse(cx, bottom - sh * 0.2, w * 0.4, sh * 0.25, 0, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawPerson = function drawPerson(el, isChild) {
      const s = el.scale || 1;
      const dim = isChild ? DIM.child : DIM.person;
      const coat = el.color || this.city.palette.accent;
      const phase = $.hash(el.id) % 100;
      this.addSprite(el.x, 0, el.z, dim.w * s, dim.h * s, (g, cx, bottom, w, h) => {
        const walk = Math.sin(this.clock * 2.4 + phase) * h * 0.025;
        const skin = '#d9ab85';
        const dark = $.shade(coat, -0.28);
        // legs
        g.strokeStyle = '#3f3c3a';
        g.lineWidth = Math.max(1.2, w * 0.12);
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(cx - w * 0.08, bottom - h * 0.44);
        g.lineTo(cx - w * 0.13 + walk, bottom);
        g.moveTo(cx + w * 0.08, bottom - h * 0.44);
        g.lineTo(cx + w * 0.13 - walk, bottom);
        g.stroke();
        // coat
        g.fillStyle = coat;
        g.beginPath();
        g.moveTo(cx - w * 0.22, bottom - h * 0.38);
        g.lineTo(cx - w * 0.16, bottom - h * 0.72);
        g.quadraticCurveTo(cx, bottom - h * 0.8, cx + w * 0.16, bottom - h * 0.72);
        g.lineTo(cx + w * 0.22, bottom - h * 0.38);
        g.closePath();
        g.fill();
        g.fillStyle = dark;
        g.fillRect(cx - w * 0.1, bottom - h * 0.62, w * 0.2, h * 0.03);
        // arms
        g.strokeStyle = coat;
        g.lineWidth = Math.max(1.3, w * 0.09);
        g.beginPath();
        g.moveTo(cx - w * 0.16, bottom - h * 0.66);
        g.lineTo(cx - w * 0.31, bottom - h * 0.43 + walk);
        g.moveTo(cx + w * 0.16, bottom - h * 0.66);
        g.lineTo(cx + w * 0.31, bottom - h * 0.43 - walk);
        g.stroke();
        // head
        g.fillStyle = skin;
        g.beginPath();
        g.arc(cx, bottom - h * 0.83, h * 0.078, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#2f2b2b';
        g.beginPath();
        g.arc(cx, bottom - h * 0.855, h * 0.078, Math.PI, Math.PI * 2);
        g.fill();
        if (el.variant === 3) {
          g.fillStyle = '#3d4a4c';
          g.beginPath();
          g.ellipse(cx, bottom - h * 0.9, h * 0.11, h * 0.022, 0, 0, Math.PI * 2);
          g.fill();
          g.fillRect(cx - h * 0.06, bottom - h * 0.945, h * 0.12, h * 0.05);
        }
        // scarf or bag
        if (el.variant % 2) {
          g.fillStyle = '#d8c5a4';
          g.fillRect(cx - w * 0.2, bottom - h * 0.72, w * 0.4, h * 0.035);
        }
        if (el.variant === 1) {
          g.fillStyle = '#7c5d43';
          g.fillRect(cx + w * 0.2, bottom - h * 0.54, w * 0.15, h * 0.18);
        }
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawPanda = function drawPanda(el) {
      const s = el.scale || 1;
      const phase = $.hash(el.id) % 9;
      this.addSprite(el.x, 0, el.z, 0.9 * s, 0.95 * s, (g, cx, bottom, w, h) => {
        const bob = Math.sin(this.clock * 1.2 + phase) * h * 0.01;
        g.fillStyle = '#f2efe6';
        g.beginPath();
        g.ellipse(cx, bottom - h * 0.45 + bob, w * 0.31, h * 0.33, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#242424';
        g.beginPath();
        g.arc(cx, bottom - h * 0.78 + bob, h * 0.2, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#f2efe6';
        g.beginPath();
        g.arc(cx, bottom - h * 0.76 + bob, h * 0.13, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#242424';
        g.beginPath();
        g.ellipse(cx - w * 0.09, bottom - h * 0.7 + bob, w * 0.07, h * 0.065, -0.2, 0, Math.PI * 2);
        g.ellipse(cx + w * 0.09, bottom - h * 0.7 + bob, w * 0.07, h * 0.065, 0.2, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.ellipse(cx - w * 0.24, bottom - h * 0.5 + bob, w * 0.13, h * 0.16, 0.3, 0, Math.PI * 2);
        g.ellipse(cx + w * 0.24, bottom - h * 0.5 + bob, w * 0.13, h * 0.16, -0.3, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#62905a';
        g.fillRect(cx - w * 0.02, bottom - h * 0.58 + bob, w * 0.08, h * 0.4);
        g.fillStyle = '#86ad6d';
        g.beginPath();
        g.ellipse(cx + w * 0.3, bottom - h * 0.5, w * 0.12, h * 0.06, 0.4, 0, Math.PI * 2);
        g.ellipse(cx - w * 0.3, bottom - h * 0.44, w * 0.1, h * 0.05, -0.4, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawAnimal = function drawAnimal(el, kind) {
      const s = el.scale || 1;
      const color = el.color || (kind === 'cat' ? '#8b6f55' : '#8b6a4b');
      const isCat = kind === 'cat';
      const h = (isCat ? 0.55 : 0.78) * s;
      const w = (isCat ? 0.72 : 1.0) * s;
      const phase = $.hash(el.id) % 11;
      this.addSprite(el.x, 0, el.z, w, h, (g, cx, bottom, sw, sh) => {
        const bob = Math.sin(this.clock * 1.4 + phase) * sh * 0.014;
        g.fillStyle = color;
        g.beginPath();
        g.ellipse(cx, bottom - sh * 0.42 + bob, sw * 0.3, sh * 0.22, 0, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.arc(cx + sw * 0.3, bottom - sh * 0.55 + bob, sw * 0.14, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.moveTo(cx + sw * 0.21, bottom - sh * 0.62 + bob);
        g.lineTo(cx + sw * 0.25, bottom - sh * 0.8 + bob);
        g.lineTo(cx + sw * 0.32, bottom - sh * 0.66 + bob);
        g.moveTo(cx + sw * 0.33, bottom - sh * 0.65 + bob);
        g.lineTo(cx + sw * 0.39, bottom - sh * 0.8 + bob);
        g.lineTo(cx + sw * 0.42, bottom - sh * 0.62 + bob);
        g.fill();
        g.strokeStyle = color;
        g.lineWidth = isCat ? 1.2 : 1.8;
        g.beginPath();
        g.moveTo(cx - sw * 0.3, bottom - sh * 0.38);
        g.quadraticCurveTo(cx - sw * 0.52, bottom - sh * 0.62, cx - sw * 0.46, bottom - sh * 0.18);
        g.stroke();
        g.fillStyle = '#2f2b2b';
        g.beginPath();
        g.arc(cx + sw * 0.34, bottom - sh * 0.58 + bob, sw * 0.025, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawBird = function drawBird(el) {
      const s = el.scale || 1;
      const y = el.y == null ? 7.2 + (el.variant || 0) * 0.8 : el.y;
      const phase = $.hash(el.id) % 13;
      this.addSprite(el.x, y, el.z, 0.9 * s, 0.35 * s, (g, cx, bottom, w, h) => {
        const flap = Math.sin(this.clock * 4.4 + phase) * h * 0.5;
        g.strokeStyle = this.night > 0.3 ? 'rgba(220,230,240,.78)' : 'rgba(55,63,66,.82)';
        g.lineWidth = Math.max(1, w * 0.035);
        g.beginPath();
        g.moveTo(cx - w * 0.38, bottom - h * 0.24 - flap);
        g.quadraticCurveTo(cx - w * 0.12, bottom - h * 0.4, cx, bottom - h * 0.2);
        g.quadraticCurveTo(cx + w * 0.12, bottom - h * 0.4, cx + w * 0.38, bottom - h * 0.24 + flap);
        g.stroke();
      }, { elemId: el.id });
      // A small flock following the lead bird.
      for (let i = 0; i < 3; i += 1) {
        const ox = (i - 1) * 0.9 * s;
        const oz = 0.5 + i * 0.35;
        this.addSprite(el.x + ox, y + 0.2 + i * 0.14, el.z + oz, 0.35 * s, 0.16 * s, (g, cx, bottom, w, h) => {
          const flap = Math.sin(this.clock * 4.1 + phase + i) * h * 0.55;
          g.strokeStyle = 'rgba(55,63,66,.6)';
          g.lineWidth = 0.8;
          g.beginPath();
          g.moveTo(cx - w * 0.4, bottom - h * 0.2 - flap);
          g.quadraticCurveTo(cx, bottom - h * 0.45, cx + w * 0.4, bottom - h * 0.2 + flap);
          g.stroke();
        }, { alpha: 0.75 });
      }
    };

    SceneRenderer.prototype.drawBoat = function drawBoat(el) {
      const s = el.scale || 1;
      const bob = Math.sin(this.clock * 0.9 + ($.hash(el.id) % 8)) * 0.035;
      const hull = el.color || this.city.palette.roof;
      this.addEllipse(el.x, 0.06, el.z, 2.0 * s, 0.26 * s, 'rgba(30,45,50,.18)', { elemId: el.id });
      this.addSprite(el.x, 0.05 + bob, el.z, 4.1 * s, 1.35 * s, (g, cx, bottom, w, h) => {
        g.fillStyle = hull;
        g.beginPath();
        g.moveTo(cx - w * 0.5, bottom - h * 0.28);
        g.quadraticCurveTo(cx, bottom, cx + w * 0.5, bottom - h * 0.28);
        g.lineTo(cx + w * 0.36, bottom - h * 0.08);
        g.quadraticCurveTo(cx, bottom - h * 0.22, cx - w * 0.36, bottom - h * 0.08);
        g.closePath();
        g.fill();
        g.fillStyle = $.shade(hull, -0.15);
        g.fillRect(cx - w * 0.34, bottom - h * 0.24, w * 0.68, h * 0.07);
        g.fillStyle = '#e8dcc4';
        g.beginPath();
        g.moveTo(cx - w * 0.18, bottom - h * 0.24);
        g.lineTo(cx - w * 0.1, bottom - h * 0.62);
        g.lineTo(cx + w * 0.18, bottom - h * 0.62);
        g.lineTo(cx + w * 0.23, bottom - h * 0.24);
        g.closePath();
        g.fill();
        g.fillStyle = 'rgba(44,66,74,.8)';
        g.fillRect(cx - w * 0.08, bottom - h * 0.58, w * 0.13, h * 0.1);
        g.strokeStyle = '#7d5d43';
        g.lineWidth = 1.1;
        g.beginPath();
        g.moveTo(cx + w * 0.02, bottom - h * 0.62);
        g.lineTo(cx + w * 0.02, bottom - h * 0.92);
        g.stroke();
        g.fillStyle = '#d8c5a4';
        g.beginPath();
        g.moveTo(cx + w * 0.02, bottom - h * 0.9);
        g.quadraticCurveTo(cx + w * 0.17, bottom - h * 0.83, cx + w * 0.03, bottom - h * 0.7);
        g.closePath();
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawCar = function drawCar(el) {
      const s = el.scale || 1;
      const dim = DIM.car;
      const color = el.color || '#8d5b4b';
      const rot = el.rotation || 0;
      const w = dim.w * s;
      const d = dim.d * s;
      this.addBox(el, el.x, 0.26, el.z, w, 0.55 * s, d, color, { rotation: rot, windows: false, outline: true });
      this.addBox(el, el.x, 0.81, el.z - d * 0.03, w * 0.58, 0.48 * s, d * 0.88, $.mix(color, '#9bb6bf', 0.5), { rotation: rot, windows: false });
      for (let i = -1; i <= 1; i += 2) {
        for (let j = -1; j <= 1; j += 2) {
          const p = this._point(el.x, el.z, rot, i * w * 0.3, 0, j * d * 0.42);
          this.addEllipse(p.x, 0.27, p.z, 0.25 * s, 0.25 * s, '#252728', { elemId: el.id, rotation: 0 });
          this.addEllipse(p.x, 0.27, p.z, 0.11 * s, 0.11 * s, '#9ba1a1', { elemId: el.id });
        }
      }
      if (this.night > 0.2) {
        const p = this._point(el.x, el.z, rot, 0, 0.45, d / 2 + 0.02);
        this.addEllipse(p.x, 0.45, p.z, 0.13, 0.09, '#ffe2a1', { elemId: el.id, glow: 'rgba(255,218,140,.8)' });
        this.addEllipse(p.x - (p.x - el.x) * 1.3, 0.45, p.z - (p.z - el.z) * 1.3, 0.12, 0.08, '#ffdf9b', { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawBus = function drawBus(el) {
      const s = el.scale || 1;
      const dim = DIM.bus;
      const color = el.color || '#4f7280';
      const rot = el.rotation || 0;
      const w = dim.w * s;
      const d = dim.d * s;
      this.addBox(el, el.x, 0.32, el.z, w, 1.65 * s, d, color, { rotation: rot, windows: true, rows: 1, cols: 7, outline: true });
      this.addBox(el, el.x, 1.97, el.z, w * 0.94, 0.22 * s, d * 0.94, $.shade(color, 0.12), { rotation: rot, windows: false });
      for (let i = -1; i <= 1; i += 2) {
        for (let j = -1; j <= 1; j += 2) {
          const p = this._point(el.x, el.z, rot, i * w * 0.32, 0, j * d * 0.43);
          this.addEllipse(p.x, 0.3, p.z, 0.3 * s, 0.3 * s, '#252728', { elemId: el.id });
        }
      }
      if (this.night > 0.2) {
        const p = this._point(el.x, el.z, rot, 0, 0.7, d / 2 + 0.02);
        this.addEllipse(p.x, 0.7, p.z, 0.16, 0.1, '#ffe0a0', { elemId: el.id, glow: 'rgba(255,218,140,.7)' });
      }
    };

    SceneRenderer.prototype.drawDogSled = function drawDogSled(el) {
      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const wood = el.color || '#7a5b43';
      const sledZ = el.z - 0.75 * s;
      // Sled and runners.
      this.addBox(el, el.x, 0.22 * s, sledZ, 1.35 * s, 0.22 * s, 0.68 * s, wood, { rotation: rot, windows: false, outline: true });
      this.addBox(el, this._point(el.x, sledZ, rot, 0, 0, 0).x, 0.55 * s, this._point(el.x, sledZ, rot, 0, 0, 0).z, 1.1 * s, 0.5 * s, 0.12, '#5c4432', { rotation: rot, windows: false });
      for (let i = -1; i <= 1; i += 2) {
        const p = this._point(el.x, sledZ, rot, i * 0.62 * s, 0, 0);
        this.addLine({ x: p.x, y: 0.16 * s, z: p.z - 0.45 * s }, { x: p.x, y: 0.16 * s, z: p.z + 0.55 * s }, '#4d5559', 0.9, { elemId: el.id, noHit: true });
      }
      // Three huskies in front, each a small readable silhouette.
      for (let i = -1; i <= 1; i += 1) {
        const dx = el.x + i * 0.72 * s;
        const dz = el.z + 0.75 * s + Math.abs(i) * 0.15 * s;
        const dogColor = i === 0 ? '#e6e2d8' : (i < 0 ? '#8f9496' : '#c7b8a3');
        this.addLine({ x: dx, y: 0.5 * s, z: dz - 0.4 * s }, { x: el.x, y: 0.36 * s, z: sledZ + 0.3 * s }, '#c9a26b', 0.7, { alpha: 0.7, elemId: el.id, noHit: true });
        this.addSprite(dx, 0, dz, 0.78 * s, 0.78 * s, (g, cx, bottom, w, h) => {
          g.fillStyle = dogColor;
          g.beginPath();
          g.ellipse(cx, bottom - h * 0.38, w * 0.28, h * 0.2, 0, 0, Math.PI * 2);
          g.fill();
          g.beginPath();
          g.arc(cx + w * 0.28, bottom - h * 0.55, w * 0.14, 0, Math.PI * 2);
          g.fill();
          g.beginPath();
          g.moveTo(cx + w * 0.22, bottom - h * 0.64);
          g.lineTo(cx + w * 0.24, bottom - h * 0.82);
          g.lineTo(cx + w * 0.32, bottom - h * 0.66);
          g.moveTo(cx + w * 0.31, bottom - h * 0.66);
          g.lineTo(cx + w * 0.38, bottom - h * 0.82);
          g.lineTo(cx + w * 0.4, bottom - h * 0.63);
          g.fill();
          g.strokeStyle = '#4b4a46';
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(cx - w * 0.2, bottom - h * 0.26);
          g.lineTo(cx - w * 0.24, bottom);
          g.moveTo(cx + w * 0.12, bottom - h * 0.26);
          g.lineTo(cx + w * 0.16, bottom);
          g.stroke();
          g.fillStyle = '#b63f37';
          g.fillRect(cx - w * 0.1, bottom - h * 0.52, w * 0.34, h * 0.035);
          g.fillStyle = '#2f2b2b';
          g.beginPath();
          g.arc(cx + w * 0.34, bottom - h * 0.58, w * 0.022, 0, Math.PI * 2);
          g.fill();
        }, { elemId: el.id });
      }
      this.addTextSprite(el.x, 1.55 * s, el.z, el.name || '狗拉雪橇', 'rgba(255,235,196,.86)', 10, { elemId: el.id });
    };

    SceneRenderer.prototype.drawBike = function drawBike(el) {      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const color = el.color || '#526d6b';
      const p1 = this._point(el.x, el.z, rot, -0.52 * s, 0, 0);
      const p2 = this._point(el.x, el.z, rot, 0.52 * s, 0, 0);
      this.addEllipse(p1.x, 0.34 * s, p1.z, 0.3 * s, 0.3 * s, null, { elemId: el.id, stroke: '#3c4141', lineWidth: 1.4 });
      this.addEllipse(p2.x, 0.34 * s, p2.z, 0.3 * s, 0.3 * s, null, { elemId: el.id, stroke: '#3c4141', lineWidth: 1.4 });
      this.addLine(p1, { x: el.x, y: 0.72 * s, z: el.z }, color, 1.4, { elemId: el.id });
      this.addLine({ x: el.x, y: 0.72 * s, z: el.z }, p2, color, 1.4, { elemId: el.id });
      this.addLine(p1, { x: el.x - 0.05 * s, y: 0.6 * s, z: el.z }, color, 1.2, { elemId: el.id });
      this.addLine({ x: el.x - 0.05 * s, y: 0.6 * s, z: el.z }, { x: el.x + 0.5 * s, y: 0.6 * s, z: el.z }, color, 1.2, { elemId: el.id });
      this.addLine({ x: el.x + 0.42 * s, y: 0.78 * s, z: el.z }, { x: el.x + 0.52 * s, y: 0.78 * s, z: el.z }, '#3c4141', 2, { elemId: el.id });
    };
