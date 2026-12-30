    SceneRenderer.prototype.waterStart = function waterStart() {
      if (this.city.style === 'canal' || this.city.style === 'waterTown') return 12.4;
      if (this.city.style === 'lake' || this.city.style === 'coast') return 14.6;
      return 16.5;
    };

    SceneRenderer.prototype.faceColor = function faceColor(base, normal) {
      const dot = Math.max(0, this._dot(normal, this.lightDir));
      const light = this.ambient + (1 - this.ambient) * dot * 0.92;
      let c = $.shade(base, (light - 0.76) * 0.62);
      c = $.mixRgb(c, this.lightTint, 0.13);
      if (this.night > 0.02) c = $.mix(c, '#1a2238', this.night * 0.3);
      return c;
    };

    SceneRenderer.prototype._rot = function _rot(cx, cz, rot, lx, lz) {
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      return { x: cx + lx * cos - lz * sin, z: cz + lx * sin + lz * cos };
    };

    SceneRenderer.prototype._point = function _point(cx, cz, rot, lx, y, lz) {
      const p = this._rot(cx, cz, rot, lx, lz);
      return { x: p.x, y, z: p.z };
    };

    SceneRenderer.prototype.addBox = function addBox(el, cx, baseY, cz, w, h, d, color, opts) {
      const o = opts || {};
      const rot = o.rotation == null ? (el.rotation || 0) : o.rotation;
      const hw = w / 2;
      const hd = d / 2;
      const y0 = baseY;
      const y1 = baseY + h;
      const b = [
        this._rot(cx, cz, rot, -hw, -hd),
        this._rot(cx, cz, rot, hw, -hd),
        this._rot(cx, cz, rot, hw, hd),
        this._rot(cx, cz, rot, -hw, hd),
      ];
      const BP = (i) => ({ x: b[i].x, y: y0, z: b[i].z });
      const TP = (i) => ({ x: b[i].x, y: y1, z: b[i].z });
      const normalRot = (nx, nz) => {
        const cos = Math.cos(rot);
        const sin = Math.sin(rot);
        return { x: nx * cos - nz * sin, y: 0, z: nx * sin + nz * cos };
      };
      const faces = [
        { idx: [3, 2, 2, 3], normal: normalRot(0, 1), key: 'front' },
        { idx: [2, 1, 1, 2], normal: normalRot(1, 0), key: 'right' },
        { idx: [1, 0, 0, 1], normal: normalRot(0, -1), key: 'back' },
        { idx: [0, 3, 3, 0], normal: normalRot(-1, 0), key: 'left' },
      ];
      const topColor = this.faceColor($.shade(color, 0.08), { x: 0, y: 1, z: 0 });
      const bottomFace = [BP(0), BP(1), BP(2), BP(3)];
      const topFace = [TP(0), TP(1), TP(2), TP(3)];
      let faceIndex = 0;
      faces.forEach((face) => {
        const pts = [BP(face.idx[0]), BP(face.idx[1]), TP(face.idx[2]), TP(face.idx[3])];
        const center = {
          x: (pts[0].x + pts[1].x + pts[2].x + pts[3].x) / 4,
          y: (pts[0].y + pts[1].y + pts[2].y + pts[3].y) / 4,
          z: (pts[0].z + pts[1].z + pts[2].z + pts[3].z) / 4,
        };
        const toCam = { x: this.basis.pos.x - center.x, y: this.basis.pos.y - center.y, z: this.basis.pos.z - center.z };
        if (this._dot(face.normal, toCam) <= 0) { faceIndex += 1; return; }
        const fc = this.faceColor(color, face.normal);
        this.addPoly(pts, fc, {
          stroke: o.outline === false ? null : 'rgba(12,18,22,.2)',
          lineWidth: 0.6,
          elemId: el.id,
          alpha: o.alpha == null ? 1 : o.alpha,
        });
        if (o.windows !== false && !o.glass && (face.key === 'front' || face.key === 'back' || face.key === 'left' || face.key === 'right')) {
          this.addWindowGrid(el, pts, face.normal, {
            rows: o.rows, cols: o.cols, wide: o.wide, glass: o.glass, faceIndex,
            alpha: o.windowAlpha,
          });
          this.addFaceTexture(el, pts, face.normal, face.key);
        }
        faceIndex += 1;
      });
      if (o.top !== false) {
        this.addPoly(topFace, topColor, { stroke: o.outline === false ? null : 'rgba(12,18,22,.16)', lineWidth: 0.55, elemId: el.id });
      }
      if (o.door) this.addDoor(el, cx, cz, rot, w, d, o.doorColor || '#493e35');
      if (o.glass) {
        // A second, denser glazing layer on the front face.
        const pts = [BP(3), BP(2), TP(2), TP(3)];
        this.addWindowGrid(el, pts, faces[0].normal, { rows: o.glassRows || 9, cols: o.glassCols || 5, glass: true, faceIndex: 9, alpha: 0.9 });
      }
      return { top: y1, face: bottomFace, normal: faces[0].normal };
    };

    SceneRenderer.prototype.addWindowGrid = function addWindowGrid(el, face, normal, opts) {
      const o = opts || {};
      const glassy = o.glass || el.material === 'glass';
      const width = Math.hypot(face[1].x - face[0].x, face[1].z - face[0].z);
      const height = Math.abs(face[2].y - face[1].y);
      if (width < 0.5 || height < 0.55) return;
      const cols = o.cols || $.clamp(Math.floor(width / (glassy ? 0.62 : 1.02)), 2, glassy ? 8 : 5);
      const rows = o.rows || $.clamp(Math.floor(height / (glassy ? 0.68 : 1.22)), 1, 9);
      const mx = glassy ? 0.16 : 0.24;
      const my = glassy ? 0.18 : 0.26;
      const night = this.night;
      const offset = 0.018;
      const tint = this.lightTint;
      const warm = night > 0.16;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const u0 = (c + mx) / cols;
          const u1 = (c + 1 - mx) / cols;
          const v0 = (r + my) / rows;
          const v1 = (r + 1 - my) / rows;
          const b0 = {
            x: $.lerp(face[0].x, face[1].x, u0), y: face[0].y, z: $.lerp(face[0].z, face[1].z, u0),
          };
          const b1 = {
            x: $.lerp(face[0].x, face[1].x, u1), y: face[0].y, z: $.lerp(face[0].z, face[1].z, u1),
          };
          const t0 = {
            x: $.lerp(face[3].x, face[2].x, u0), y: face[3].y, z: $.lerp(face[3].z, face[2].z, u0),
          };
          const t1 = {
            x: $.lerp(face[3].x, face[2].x, u1), y: face[3].y, z: $.lerp(face[3].z, face[2].z, u1),
          };
          const q = [
            { x: $.lerp(b0.x, t0.x, v0), y: $.lerp(b0.y, t0.y, v0), z: $.lerp(b0.z, t0.z, v0) },
            { x: $.lerp(b1.x, t1.x, v0), y: $.lerp(b1.y, t1.y, v0), z: $.lerp(b1.z, t1.z, v0) },
            { x: $.lerp(b1.x, t1.x, v1), y: $.lerp(b1.y, t1.y, v1), z: $.lerp(b1.z, t1.z, v1) },
            { x: $.lerp(b0.x, t0.x, v1), y: $.lerp(b0.y, t0.y, v1), z: $.lerp(b0.z, t0.z, v1) },
          ];
          const off = { x: normal.x * offset, y: 0, z: normal.z * offset };
          const qq = q.map((p) => ({ x: p.x + off.x, y: p.y + off.y, z: p.z + off.z }));
          const seed = ($.hash(el.id + ':' + (o.faceIndex || 0) + ':' + r + ':' + c) % 1000) / 1000;
          const lit = seed < (warm ? 0.48 : 0.06);
          let fill;
          if (lit) {
            fill = seed > 0.82 ? '#fff1c7' : '#ffd287';
          } else if (night > 0.2) {
            fill = $.mix('#1b2a3c', '#43586d', seed * 0.4);
          } else {
            fill = $.mix($.mix(el.color || this.city.palette.wall, '#4e6a78', 0.48), tint, 0.12);
          }
          this.addPoly(qq, fill, {
            stroke: night > 0.4 ? null : 'rgba(20,28,35,.22)',
            lineWidth: 0.35,
            elemId: el.id,
            alpha: lit ? 0.94 : 0.78,
          });
        }
      }
    };

    SceneRenderer.prototype.addFaceTexture = function addFaceTexture(el, face, normal, key) {
      const material = el.material || 'tile';
      if (material === 'tile' || material === 'glass') return;
      const base = el.color || this.city.palette.wall;
      const ink = $.rgba($.mix(base, '#161b1c', 0.42), 0.34);
      const off = { x: normal.x * 0.012, y: 0, z: normal.z * 0.012 };
      const at = (u, v) => {
        const b = {
          x: $.lerp(face[0].x, face[1].x, u), y: face[0].y, z: $.lerp(face[0].z, face[1].z, u),
        };
        const t = {
          x: $.lerp(face[3].x, face[2].x, u), y: face[3].y, z: $.lerp(face[3].z, face[2].z, u),
        };
        return {
          x: $.lerp(b.x, t.x, v) + off.x,
          y: $.lerp(b.y, t.y, v) + off.y,
          z: $.lerp(b.z, t.z, v) + off.z,
        };
      };
      const line = (a, b, alpha) => this.addLine(a, b, ink, 0.55, { alpha: alpha == null ? 0.24 : alpha, elemId: el.id, noHit: true });
      if (material === 'brick') {
        [0.2, 0.4, 0.6, 0.8].forEach((v) => line(at(0, v), at(1, v), 0.2));
        [0.25, 0.5, 0.75].forEach((u) => line(at(u, 0), at(u, 0.45), 0.1));
      } else if (material === 'stone') {
        [0.32, 0.66].forEach((v) => line(at(0, v), at(1, v), 0.2));
        [0.33, 0.66].forEach((u) => line(at(u, 0), at(u, 1), 0.12));
      } else if (material === 'wood') {
        for (let i = 1; i < 8; i += 1) line(at(i / 8, 0), at(i / 8, 1), 0.13);
      } else if (material === 'metal') {
        line(at(0, 0.55), at(1, 0.55), 0.22);
        line(at(0, 0.18), at(1, 0.18), 0.1);
      }
    };

    SceneRenderer.prototype.addDoor = function addDoor(el, cx, cz, rot, w, d, color) {      const hd = d / 2 + 0.022;
      const x0 = -Math.min(0.48, w * 0.16);
      const x1 = -x0;
      const y0 = 0.02;
      const y1 = Math.min(1.75, Math.max(0.9, d * 0.5));
      const p = [
        this._point(cx, cz, rot, x0, y0, hd),
        this._point(cx, cz, rot, x1, y0, hd),
        this._point(cx, cz, rot, x1, y1, hd),
        this._point(cx, cz, rot, x0, y1, hd),
      ];
      this.addPoly(p, color, { stroke: 'rgba(20,20,20,.22)', lineWidth: 0.5, elemId: el.id });
      const knob = this._point(cx, cz, rot, x1 - 0.08, y1 * 0.52, hd + 0.01);
      this.addEllipse(knob.x, knob.y, knob.z, 0.025, 0.025, '#d9bc7a', { elemId: el.id });
    };

    SceneRenderer.prototype.addPitchedRoof = function addPitchedRoof(el, cx, baseY, cz, w, d, rot, color, roofH, opts) {
      const o = opts || {};
      const over = o.overhang == null ? 0.38 : o.overhang;
      const hw = w / 2 + over;
      const hd = d / 2 + over;
      const ridgeY = baseY + roofH;
      const p = (lx, y, lz) => this._point(cx, cz, rot, lx, y, lz);
      const eFL = p(-hw, baseY, hd);
      const eFR = p(hw, baseY, hd);
      const eBL = p(-hw, baseY, -hd);
      const eBR = p(hw, baseY, -hd);
      const rL = p(-hw, ridgeY, 0);
      const rR = p(hw, ridgeY, 0);
      const front = [eFL, eFR, rR, rL];
      const back = [eBR, eBL, rL, rR];
      const roofColor = color || this.city.palette.roof;
      this.addPoly(front, this.faceColor(roofColor, this._norm({ x: 0, y: 1, z: 1 })), { stroke: 'rgba(18,22,24,.25)', lineWidth: 0.6, elemId: el.id });
      this.addPoly(back, this.faceColor(roofColor, this._norm({ x: 0, y: 1, z: -1 })), { stroke: 'rgba(18,22,24,.25)', lineWidth: 0.6, elemId: el.id });
      const gableL = [p(-w / 2, baseY, -d / 2), p(-w / 2, baseY, d / 2), p(-w / 2, ridgeY, 0)];
      const gableR = [p(w / 2, baseY, d / 2), p(w / 2, baseY, -d / 2), p(w / 2, ridgeY, 0)];
      this.addPoly(gableL, this.faceColor(o.wallColor || this.city.palette.wall, { x: -1, y: 0, z: 0 }), { elemId: el.id });
      this.addPoly(gableR, this.faceColor(o.wallColor || this.city.palette.wall, { x: 1, y: 0, z: 0 }), { elemId: el.id });
      // Tile courses: each line is an eave-to-ridge seam.
      const tileColor = $.mix(roofColor, '#1b2224', 0.35);
      const tiles = o.tiles == null ? 7 : o.tiles;
      for (let i = 1; i < tiles; i += 1) {
        const t = i / tiles;
        const lx = $.lerp(-hw, hw, t);
        this.addLine(p(lx, baseY + 0.01, hd), p(lx, ridgeY, 0), tileColor, 0.55, { alpha: 0.5, elemId: el.id, noHit: true });
        this.addLine(p(lx, ridgeY, 0), p(lx, baseY + 0.01, -hd), tileColor, 0.55, { alpha: 0.38, elemId: el.id, noHit: true });
      }
      this.addLine(p(-hw, ridgeY, 0), p(hw, ridgeY, 0), $.shade(roofColor, -0.28), 1.4, { elemId: el.id, noHit: true });
      if (o.upturned) {
        const up = roofH * 0.34;
        this.addLine(rL, p(-hw - 0.24, ridgeY + up * 0.55, 0.18), '#e9c98e', 1.1, { alpha: 0.8, elemId: el.id, noHit: true });
        this.addLine(rR, p(hw + 0.24, ridgeY + up * 0.55, 0.18), '#e9c98e', 1.1, { alpha: 0.8, elemId: el.id, noHit: true });
        this.addLine(rL, p(-hw - 0.18, ridgeY + up * 0.42, -0.18), '#e9c98e', 0.9, { alpha: 0.6, elemId: el.id, noHit: true });
        this.addLine(rR, p(hw + 0.18, ridgeY + up * 0.42, -0.18), '#e9c98e', 0.9, { alpha: 0.6, elemId: el.id, noHit: true });
      }
    };

    SceneRenderer.prototype.addTextSprite = function addTextSprite(x, y, z, text, color, size, opts) {
      const p = this.project({ x, y, z });
      if (!p) return;
      const fs = size || 12;
      this.primitives.push({
        kind: 'sprite', x: p.x, bottom: p.y, w: 0, h: 0, depth: p.z,
        draw: (g, cx, bottom) => {
          g.font = '600 ' + fs + 'px "Microsoft YaHei", "PingFang SC", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillStyle = color || 'rgba(255,247,226,.92)';
          g.shadowColor = 'rgba(0,0,0,.35)';
          g.shadowBlur = 4;
          g.fillText(text, cx, bottom);
          g.shadowBlur = 0;
        },
        alpha: (opts && opts.alpha) == null ? 1 : opts.alpha,
        elemId: opts && opts.elemId,
      });
      if (opts && opts.elemId) this._recordHit(opts.elemId, p.x - 12, p.y - 8, p.x + 12, p.y + 8, p.z);
    };

    SceneRenderer.prototype._fillWorldPoly = function _fillWorldPoly(worldPts, fill, alpha) {
      const pts = this._screenPoints(worldPts);
      if (!pts) return;
      this.ctx.save();
      this.ctx.globalAlpha = alpha == null ? 1 : alpha;
      this.ctx.fillStyle = fill;
      this.ctx.beginPath();
      this.ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i += 1) this.ctx.lineTo(pts[i].x, pts[i].y);
      this.ctx.closePath();
      this.ctx.fill();
      this.ctx.restore();
    };

    SceneRenderer.prototype._strokeWorld = function _strokeWorld(a, b, color, width, alpha) {
      const seg = this._screenLine(a, b);
      if (!seg) return;
      this.ctx.save();
      this.ctx.globalAlpha = alpha == null ? 1 : alpha;
      this.ctx.strokeStyle = color;
      this.ctx.lineWidth = width || 1;
      this.ctx.beginPath();
      this.ctx.moveTo(seg[0].x, seg[0].y);
      this.ctx.lineTo(seg[1].x, seg[1].y);
      this.ctx.stroke();
      this.ctx.restore();
    };

    SceneRenderer.prototype.drawSky = function drawSky(ctx) {
      const w = this.width;
      const h = this.height;
      const horizon = $.clamp(this.horizonY, h * 0.08, h * 0.78);
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, this.sky.top);
      g.addColorStop(0.62, $.mix(this.sky.top, this.sky.bottom, 0.62));
      g.addColorStop(1, this.sky.bottom);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      const starAlpha = $.clamp((this.night - 0.15) / 0.75, 0, 1);
      if (starAlpha > 0.02) {
        ctx.save();
        for (let i = 0; i < this.stars.length; i += 1) {
          const s = this.stars[i];
          const tw = 0.55 + 0.45 * Math.sin(this.clock * 1.3 + s.p);
          ctx.globalAlpha = starAlpha * tw * 0.9;
          ctx.fillStyle = i % 9 === 0 ? '#ffe6b8' : '#eaf2ff';
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * horizon * 0.94, s.s, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (this.night > 0.32) {
        const strength = this.city.aurora ? 1 : 0.45;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const bandTop = horizon * 0.08;
        const bandBottom = horizon * 0.42;
        const band = ctx.createLinearGradient(w * 0.05, bandTop, w * 0.9, bandBottom);
        band.addColorStop(0, 'rgba(180,196,255,0)');
        band.addColorStop(0.35, 'rgba(190,204,255,' + (0.045 * strength) + ')');
        band.addColorStop(0.65, 'rgba(220,214,255,' + (0.055 * strength) + ')');
        band.addColorStop(1, 'rgba(180,196,255,0)');
        ctx.fillStyle = band;
        ctx.beginPath();
        ctx.moveTo(w * 0.02, bandTop - 30);
        ctx.lineTo(w * 0.98, bandTop + horizon * 0.1);
        ctx.lineTo(w * 0.98, bandBottom + 30);
        ctx.lineTo(w * 0.02, bandBottom - 20);
        ctx.closePath();
        ctx.fill();
        // A dense river of faint stars along the galactic band.
        for (let i = 0; i < 130; i += 1) {
          const t = i / 130;
          const x = w * (0.04 + t * 0.92) + Math.sin(i * 7.7) * 28;
          const y = bandTop + (bandBottom - bandTop) * t + Math.sin(i * 3.1 + t * 9) * horizon * 0.055;
          ctx.globalAlpha = (0.18 + (i % 5) * 0.045) * strength;
          ctx.fillStyle = i % 11 === 0 ? '#ffe9c7' : '#e8efff';
          ctx.beginPath();
          ctx.arc(x, y, 0.55 + (i % 3) * 0.42, 0, Math.PI * 2);
          ctx.fill();
        }
        // A quiet meteor every few seconds.
        const meteor = (this.clock * 0.33) % 1;
        if (meteor < 0.055) {
          const mt = meteor / 0.055;
          const x1 = w * (0.55 + mt * 0.2);
          const y1 = horizon * (0.1 + mt * 0.08);
          const grad = ctx.createLinearGradient(x1, y1, x1 - 130, y1 + 42);
          grad.addColorStop(0, 'rgba(255,248,225,.9)');
          grad.addColorStop(1, 'rgba(255,248,225,0)');
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x1 - 130, y1 + 42);
          ctx.stroke();
        }
        ctx.restore();
      }

      const dayProg = $.clamp((this.hour - 6) / 12, 0, 1);
      if (this.hour > 5.2 && this.hour < 19.2) {        const sx = w * (0.08 + dayProg * 0.84);
        const sy = horizon - Math.sin(dayProg * Math.PI) * (horizon - h * 0.1);
        const glow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 96);
        glow.addColorStop(0, $.rgba(this.sky.sun, 0.95));
        glow.addColorStop(0.18, $.rgba(this.sky.sun, 0.45));
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(sx - 120, sy - 120, 240, 240);
        ctx.beginPath();
        ctx.fillStyle = this.sky.sun;
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.night > 0.2) {
        const mp = this.hour >= 18 ? (this.hour - 18) / 8.2 : (this.hour + 6) / 8.2;
        const mx = w * (0.1 + mp * 0.8);
        const my = h * 0.08 + horizon * 0.12 * Math.sin(mp * Math.PI);
        const glow = ctx.createRadialGradient(mx, my, 2, mx, my, 54);
        glow.addColorStop(0, 'rgba(238,244,255,.9)');
        glow.addColorStop(0.24, 'rgba(220,232,255,.24)');
        glow.addColorStop(1, 'rgba(220,232,255,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(mx - 70, my - 70, 140, 140);
        ctx.beginPath();
        ctx.fillStyle = '#f0f4ff';
        ctx.arc(mx, my, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = this.sky.bottom;
        ctx.arc(mx + 5, my - 3, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      const weather = WEATHERS.find((w2) => w2.id === this.weather) || WEATHERS[0];
      const cloudiness = weather.cloud;
      const cloudTint = this.night > 0.25 ? $.mix('#6c7899', '#1a2239', this.night * 0.7) : $.mix('#ffffff', this.sky.bottom, 0.35);
      for (let i = 0; i < this.cloudSeed.length; i += 1) {
        const c = this.cloudSeed[i];
        if (c.a > cloudiness + 0.26) continue;
        const drift = (c.speed * this.clock + c.x) % 1.2;
        const x = drift * w - 80;
        const y = horizon * (0.08 + c.y * 0.74);
        const cw = c.w * w;
        const ch = c.h * h * 0.8;
        const cg = ctx.createRadialGradient(x, y, 1, x, y, cw * 0.6);
        cg.addColorStop(0, $.rgba(cloudTint, 0.24 + cloudiness * 0.26));
        cg.addColorStop(0.45, $.rgba(cloudTint, 0.12 + cloudiness * 0.16));
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(x, y, cw, ch, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    SceneRenderer.prototype.drawAurora = function drawAurora(ctx, horizon) {
      const w = this.width;
      const t = this.clock;
      const intensity = $.clamp(this.night * 1.2, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const ribbons = [
        { off: 0.12, amp: 0.20, a: 0.5, c1: 'rgba(58,255,166,0)', c2: 'rgba(74,255,184,.52)', c3: 'rgba(68,214,255,.16)' },
        { off: 0.27, amp: 0.17, a: 0.4, c1: 'rgba(124,98,255,0)', c2: 'rgba(133,106,255,.42)', c3: 'rgba(80,200,255,.12)' },
        { off: 0.41, amp: 0.13, a: 0.3, c1: 'rgba(56,255,196,0)', c2: 'rgba(62,238,208,.36)', c3: 'rgba(130,160,255,.08)' },
      ];
      ribbons.forEach((r, k) => {
        const baseY = horizon * (r.off + 0.02);
        const amp = horizon * r.amp;
        const grad = ctx.createLinearGradient(0, baseY - amp * 1.2, 0, baseY + amp * 1.5);
        grad.addColorStop(0, r.c1);
        grad.addColorStop(0.34, r.c2);
        grad.addColorStop(0.7, r.c3);
        grad.addColorStop(1, 'rgba(80,180,255,0)');
        ctx.fillStyle = grad;
        ctx.globalAlpha = intensity * r.a * (0.88 + 0.12 * Math.sin(t * 0.7 + k));
        ctx.beginPath();
        for (let x = -80; x <= w + 80; x += 28) {
          const y = baseY
            + Math.sin(x * 0.008 + t * 0.22 + k * 1.9) * amp * 0.42
            + Math.sin(x * 0.0032 - t * 0.13 + k) * amp * 0.32;
          if (x === -80) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        for (let x = w + 80; x >= -80; x -= 28) {
          const y = baseY + amp * (0.9 + 0.18 * Math.sin(x * 0.004 + t * 0.17 + k * 2.2));
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
      });
      // Bright vertical curtains give the aurora its unmistakable shape.
      ctx.globalAlpha = intensity * 0.5;
      for (let i = 0; i < 40; i += 1) {
        const x = ((i * 83.7 + Math.sin(t * 0.12 + i) * 16) % (w + 120)) - 60;
        const top = horizon * (0.08 + (i % 7) * 0.032) + Math.sin(t * 0.25 + i * 1.3) * horizon * 0.025;
        const bottom = horizon * (0.4 + (i % 5) * 0.035);
        const rg = ctx.createLinearGradient(0, top, 0, bottom);
        rg.addColorStop(0, i % 3 === 0 ? 'rgba(170,140,255,.5)' : 'rgba(80,255,184,.46)');
        rg.addColorStop(0.68, 'rgba(70,228,206,.14)');
        rg.addColorStop(1, 'rgba(70,228,206,0)');
        ctx.fillStyle = rg;
        ctx.fillRect(x, top, 1.8 + (i % 4) * 1.4, bottom - top);
      }
      // A soft green pool just above the mountains.
      const pool = ctx.createRadialGradient(w * 0.52, horizon * 0.44, 4, w * 0.52, horizon * 0.44, w * 0.4);
      pool.addColorStop(0, 'rgba(80,255,190,' + (0.12 * intensity) + ')');
      pool.addColorStop(0.5, 'rgba(60,210,190,' + (0.06 * intensity) + ')');
      pool.addColorStop(1, 'rgba(60,210,190,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, w, horizon);
      ctx.restore();
    };

    SceneRenderer.prototype.drawMountains = function drawMountains(ctx) {
      const w = this.width;
      const h = this.height;
      const terrain = this.city.terrain;
      const horizon = $.clamp(this.horizonY, h * 0.16, h * 0.8);
      const seed = $.hash(this.city.id + terrain);
      const rng = $.rng(seed);
      const phase = this.camera.yaw * 22;
      const amps = { mountain: 130, karst: 156, snow: 148, lake: 62, coast: 34, plain: 20, grass: 26, highland: 92, river: 40, waterTown: 30 };
      const ampBase = amps[terrain] || 40;
      const layers = terrain === 'coast' ? 2 : 3;
      for (let layer = 0; layer < layers; layer += 1) {
        const amp = ampBase * (0.55 + layer * 0.28);
        const baseY = horizon + 12 + layer * (h * 0.028);
        const dark = this.night > 0.2 ? $.mix(this.city.palette.nature, '#0c1524', 0.55 + layer * 0.08) : $.mix(this.city.palette.nature, this.city.palette.haze, 0.15 + layer * 0.1);
        const color = terrain === 'snow'
          ? $.mix($.mix(dark, '#dfeaf2', 0.28), this.sky.bottom, 0.12 + layer * 0.06)
          : $.mix(dark, this.sky.bottom, 0.2 + layer * 0.08);
        ctx.beginPath();
        ctx.moveTo(-60, baseY + 30);
        const step = 54;
        for (let x = -60, i = 0; x <= w + 80; x += step, i += 1) {
          const n = Math.sin((x + phase + layer * 31) * 0.017 + rng() * 1.6);
          const n2 = Math.sin((x + phase * 1.4 + layer * 17) * 0.041 + rng() * 2.4);
          const peak = (0.4 + 0.6 * Math.abs(n)) * amp + Math.abs(n2) * amp * 0.32;
          ctx.lineTo(x, baseY - peak);
        }
        ctx.lineTo(w + 80, baseY + 40);
        ctx.lineTo(w + 80, horizon + 42);
        ctx.lineTo(-60, horizon + 42);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        if (terrain === 'snow' && layer === layers - 1) {
          ctx.save();
          ctx.globalAlpha = 0.22;
          ctx.strokeStyle = '#f4f8fb';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.restore();
        }
      }
      if (terrain === 'karst') {
        // Rounded limestone towers, drawn as overlapping green-grey silhouettes.
        ctx.save();
        for (let i = 0; i < 6; i += 1) {
          const cx = (i + 0.35) / 6 * w + Math.sin(i * 2.1) * 30;
          const cw = 34 + (i % 3) * 17;
          const ch = 80 + (i % 4) * 36;
          const top = horizon - ch;
          const grad = ctx.createLinearGradient(0, top, 0, horizon + 18);
          grad.addColorStop(0, $.mix(this.city.palette.nature, '#f0f3ec', 0.18));
          grad.addColorStop(1, $.mix(this.city.palette.nature, '#142019', 0.36));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(cx - cw, horizon + 16);
          ctx.bezierCurveTo(cx - cw * 0.9, top + ch * 0.35, cx - cw * 0.25, top - 20, cx, top + 5);
          ctx.bezierCurveTo(cx + cw * 0.3, top - 18, cx + cw * 0.95, top + ch * 0.32, cx + cw, horizon + 16);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      if (terrain === 'coast' || terrain === 'river' || (this.city.water && terrain === 'lake')) {
        ctx.save();
        ctx.globalAlpha = 0.5;
        const sea = ctx.createLinearGradient(0, horizon, 0, horizon + 30);
        sea.addColorStop(0, $.rgba(this.city.palette.water, 0.55));
        sea.addColorStop(1, $.rgba(this.city.palette.water, 0));
        ctx.fillStyle = sea;
        ctx.fillRect(0, horizon, w, 32);
        ctx.restore();
      }
    };

    SceneRenderer.prototype.drawGround = function drawGround(ctx) {
      const w = this.width;
      const h = this.height;
      const horizon = $.clamp(this.horizonY, h * 0.08, h * 0.82);
      const rawGround = this.city.palette.ground;
      const ground = this.night > 0.12 ? $.mix(rawGround, '#283b52', this.night * 0.55) : rawGround;
      const haze = this.night > 0.12 ? $.mix(this.city.palette.haze, '#334760', this.night * 0.6) : this.city.palette.haze;
      const g = ctx.createLinearGradient(0, horizon, 0, h);
      g.addColorStop(0, $.mix(ground, haze, 0.62));
      g.addColorStop(0.32, $.mix(ground, haze, 0.22));
      g.addColorStop(1, $.shade(ground, -0.24 - this.night * 0.12));
      ctx.fillStyle = g;
      ctx.fillRect(0, Math.max(0, horizon), w, h - Math.max(0, horizon));

      // Plaza, avenue, and a cross street are drawn in world space so they
      // recede correctly when the camera orbits.
      const plaza = [];
      for (let i = 0; i < 40; i += 1) {
        const a = (i / 40) * Math.PI * 2;
        plaza.push({ x: Math.cos(a) * 4.6, y: 0.012, z: 2.5 + Math.sin(a) * 3.9 });
      }
      this._fillWorldPoly(plaza, $.mix(ground, '#d8d2c4', 0.34), 0.75);
      this._fillWorldPoly([
        { x: -3.3, y: 0.01, z: -5.5 }, { x: 3.3, y: 0.01, z: -5.5 },
        { x: 3.9, y: 0.01, z: 13.5 }, { x: -3.9, y: 0.01, z: 13.5 },
      ], $.mix(ground, '#d7d0c2', 0.42), 0.85);
      this._fillWorldPoly([
        { x: -28, y: 0.008, z: 5.2 }, { x: 28, y: 0.008, z: 5.2 },
        { x: 28, y: 0.008, z: 8.0 }, { x: -28, y: 0.008, z: 8.0 },
      ], $.mix(ground, '#c9c1b1', 0.36), 0.7);
      // Zebra crossing on the avenue, a small sign that streets are lived in.
      for (let i = -3; i <= 3; i += 1) {
        this._fillWorldPoly([
          { x: i * 0.88 - 0.24, y: 0.016, z: 5.55 }, { x: i * 0.88 + 0.24, y: 0.016, z: 5.55 },
          { x: i * 0.88 + 0.24, y: 0.016, z: 7.65 }, { x: i * 0.88 - 0.24, y: 0.016, z: 7.65 },
        ], 'rgba(242,238,226,.32)', 0.7);
      }
      // Paving seams.
      const seam = this.night > 0.35 ? 'rgba(222,230,230,.13)' : 'rgba(255,255,255,.22)';
      for (let z = -4; z <= 13; z += 1.8) {
        this._strokeWorld({ x: -3.3, y: 0.02, z }, { x: 3.3, y: 0.02, z }, seam, 0.6, 0.6);
      }
      for (let x = -28; x <= 28; x += 2.6) {
        this._strokeWorld({ x, y: 0.018, z: 5.2 }, { x, y: 0.018, z: 8.0 }, seam, 0.55, 0.44);
      }
      // Warm tree wells and grass patches.
      const rng = $.rng($.hash(this.city.id + 'paving'));
      for (let i = 0; i < 16; i += 1) {
        const x = (rng() - 0.5) * 44;
        const z = -14 + rng() * 25;
        if (Math.abs(x) < 5 && z > -4 && z < 12) continue;
        this._fillWorldPoly([
          { x: x - 0.7, y: 0.014, z: z - 0.55 }, { x: x + 0.7, y: 0.014, z: z - 0.55 },
          { x: x + 0.7, y: 0.014, z: z + 0.55 }, { x: x - 0.7, y: 0.014, z: z + 0.55 },
        ], $.mix(ground, this.city.palette.nature, 0.48), 0.5);
      }
      if (this.city.id === 'mohe') {
        // Soft snow drifts and blue hollows make the white ground read as depth.
        for (let i = 0; i < 26; i += 1) {
          const x = (rng() - 0.5) * 48;
          const z = -15 + rng() * 27;
          if (Math.abs(x) < 4.2 && z > -3 && z < 12) continue;
          const ww = 0.8 + rng() * 2.4;
          const dd = 0.5 + rng() * 1.2;
          this._fillWorldPoly([
            { x: x - ww, y: 0.016, z: z - dd }, { x: x + ww * 0.6, y: 0.016, z: z - dd * 0.8 },
            { x: x + ww, y: 0.016, z: z + dd }, { x: x - ww * 0.7, y: 0.016, z: z + dd * 0.9 },
          ], i % 4 === 0 ? 'rgba(186,207,222,.22)' : 'rgba(248,252,255,.34)', 0.65);
        }
        // A trodden path from the station to the river.
        this._fillWorldPoly([
          { x: -1.2, y: 0.02, z: -4.8 }, { x: 1.2, y: 0.02, z: -4.8 },
          { x: 2.3, y: 0.02, z: 13.8 }, { x: -2.3, y: 0.02, z: 13.8 },
        ], 'rgba(176,198,213,.28)', 0.85);
      }
    };

    SceneRenderer.prototype.drawWater = function drawWater(ctx) {
      const w = this.width;
      const h = this.height;
      const start = this.waterStart();
      const top = this._screenPoints([
        { x: -90, y: 0.02, z: start }, { x: 90, y: 0.02, z: start },
        { x: 90, y: 0.02, z: 96 }, { x: -90, y: 0.02, z: 96 },
      ]);
      if (top) {
        const water = this.city.palette.water;
        const frozen = this.city.id === 'mohe';
        const minY = Math.min.apply(null, top.map((p) => p.y));
        const maxY = Math.max.apply(null, top.map((p) => p.y));
        const g = ctx.createLinearGradient(0, minY, 0, maxY);
        g.addColorStop(0, frozen ? $.mix('#e4f1f6', this.city.palette.haze, 0.55) : $.mix(water, this.city.palette.haze, 0.55));
        g.addColorStop(0.32, frozen ? '#c3d9e3' : water);
        g.addColorStop(1, frozen ? '#8faebf' : $.shade(water, -0.24));
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(top[0].x, top[0].y);
        for (let i = 1; i < top.length; i += 1) ctx.lineTo(top[i].x, top[i].y);
        ctx.closePath();
        ctx.fillStyle = g;
        ctx.fill();
        ctx.restore();
        if (frozen) {
          for (let i = 0; i < 9; i += 1) {
            const z = start + 2 + i * 3.4;
            const x = -40 + ((i * 13) % 70);
            this._strokeWorld({ x, y: 0.03, z }, { x: x + 9 + (i % 4), y: 0.03, z: z + 1.4 }, 'rgba(246,252,255,.42)', 0.9, 0.6);
          }
          for (let i = 0; i < 7; i += 1) {
            const x = -25 + i * 8.4;
            const z = start + 4 + (i % 5) * 3.1;
            this._fillWorldPoly([
              { x: x - 1.4, y: 0.028, z: z - 0.5 }, { x: x + 1.2, y: 0.028, z: z - 0.3 },
              { x: x + 1.5, y: 0.028, z: z + 0.7 }, { x: x - 1.1, y: 0.028, z: z + 0.5 },
            ], 'rgba(246,252,255,.3)', 0.8);
          }
        }
      }
      const lane = this.night > 0.35 ? 'rgba(190,220,232,.28)' : 'rgba(255,255,255,.34)';
      for (let z = start + 1; z < 50; z += 2.3) {
        const x = -55 + ((z * 17) % 11);
        this._strokeWorld({ x, y: 0.025, z }, { x: x + 10 + (z % 5), y: 0.025, z: z + 0.3 }, lane, 0.8, 0.35 + ((z % 3) * 0.06));
      }
      // Shore line.
      this._strokeWorld({ x: -70, y: 0.035, z: start }, { x: 70, y: 0.035, z: start }, $.mix(this.city.palette.ground, '#f0ead9', 0.55), 2.4, 0.8);
      // Sun / moon column on the water.
      const dayProg = $.clamp((this.hour - 6) / 12, 0, 1);
      if (this.hour > 5.5 && this.hour < 19.4) {
        const sx = this.width * (0.08 + dayProg * 0.84);
        const r = ctx.createLinearGradient(sx - 38, 0, sx + 38, 0);
        r.addColorStop(0, 'rgba(255,240,200,0)');
        r.addColorStop(0.5, 'rgba(255,238,194,.19)');
        r.addColorStop(1, 'rgba(255,240,200,0)');
        ctx.save();
        ctx.fillStyle = r;
        ctx.fillRect(sx - 38, this.horizonY, 76, h - this.horizonY);
        ctx.restore();
      }
      if (this.night > 0.3) {
        ctx.save();
        for (let i = 0; i < 5; i += 1) {
          const x = 18 + i * 17 + Math.sin(i * 4.2) * 42;
          const rg = ctx.createLinearGradient(x - 18, 0, x + 18, 0);
          rg.addColorStop(0, 'rgba(255,208,134,0)');
          rg.addColorStop(0.5, 'rgba(255,208,134,.12)');
          rg.addColorStop(1, 'rgba(255,208,134,0)');
          ctx.fillStyle = rg;
          ctx.fillRect(x - 18, this.horizonY + 20, 36, h - this.horizonY);
        }
        ctx.restore();
      }
    };

    SceneRenderer.prototype.drawShadows = function drawShadows(ctx) {
      if (this.night > 0.86) return;
      const weather = WEATHERS.find((w) => w.id === this.weather) || WEATHERS[0];
      const density = 1 - weather.cloud * 0.63;
      const sy = Math.max(0.2, this.lightDir.y);
      const ox = (-this.lightDir.x / sy) * 0.55;
      const oz = (-this.lightDir.z / sy) * 0.55;
      const strength = (0.13 + (1 - this.night) * 0.16) * density;
      for (let i = 0; i < this.elements.length; i += 1) {
        const el = this.elements[i];
        const dim = DIM[el.type];
        if (!dim) continue;
        if (el.type === 'bird' || el.type === 'flag') continue;
        if (this.city.water && el.z > this.waterStart() - 1.2 && el.type !== 'pier') continue;
        if (el.z > 13 && !this.city.water) continue;
        const s = el.scale || 1;
        const ew = dim.w * s * 0.52;
        const ed = dim.d * s * 0.52;
        const height = dim.h * s;
        const ofx = ox * height * 0.5;
        const ofz = oz * height * 0.5;
        const rot = el.rotation || 0;
        const pts = [
          this._point(el.x + ofx, el.z + ofz, rot, -ew, 0.018, -ed),
          this._point(el.x + ofx, el.z + ofz, rot, ew, 0.018, -ed),
          this._point(el.x + ofx, el.z + ofz, rot, ew, 0.018, ed),
          this._point(el.x + ofx, el.z + ofz, rot, -ew, 0.018, ed),
        ];
        this._fillWorldPoly(pts, 'rgba(20,28,32,' + strength.toFixed(3) + ')', 1);
        if (height > 5) {
          const longPts = pts.map((p) => ({ x: el.x + (p.x - el.x) * 1.5, y: p.y, z: el.z + (p.z - el.z) * 1.5 }));
          this._fillWorldPoly(longPts, 'rgba(20,28,32,' + (strength * 0.35).toFixed(3) + ')', 1);
        }
      }
    };

    SceneRenderer.prototype.drawSceneElements = function drawSceneElements(ctx) {
      for (let i = 0; i < this.elements.length; i += 1) {
        const el = this.elements[i];
        this.drawElement(el);
      }
    };

    SceneRenderer.prototype.drawElement = function drawElement(el) {
      switch (el.type) {
        case 'glassTower': this.drawGlassTower(el); break;
        case 'tower': this.drawTower(el); break;
        case 'house': this.drawHouse(el); break;
        case 'shop': this.drawShop(el); break;
        case 'pagoda': this.drawPagoda(el); break;
        case 'temple': this.drawTemple(el); break;
        case 'courtyard': this.drawCourtyard(el); break;
        case 'dome': this.drawDome(el); break;
        case 'lighthouse': this.drawLighthouse(el); break;
        case 'wall': this.drawWall(el); break;
        case 'bridge': this.drawBridge(el); break;
        case 'stiltHouse': this.drawStiltHouse(el); break;
        case 'yurt': this.drawYurt(el); break;
        case 'station': this.drawStation(el); break;
        case 'dogSled': this.drawDogSled(el); break;
        case 'mailbox': this.drawMailbox(el); break;
        case 'palace': this.drawPalace(el); break;
        case 'arch': this.drawArch(el); break;
        case 'karst': this.drawKarst(el); break;
        case 'tree': this.drawTree(el); break;
        case 'pine': this.drawPine(el); break;
        case 'willow': this.drawWillow(el); break;
        case 'palm': this.drawPalm(el); break;
        case 'bamboo': this.drawBamboo(el); break;
        case 'flower': this.drawFlower(el); break;
        case 'rock': this.drawRock(el); break;
        case 'person': this.drawPerson(el, false); break;
        case 'child': this.drawPerson(el, true); break;
        case 'panda': this.drawPanda(el); break;
        case 'cat': this.drawAnimal(el, 'cat'); break;
        case 'dog': this.drawAnimal(el, 'dog'); break;
        case 'bird': this.drawBird(el); break;
        case 'boat': this.drawBoat(el); break;
        case 'car': this.drawCar(el); break;
        case 'bus': this.drawBus(el); break;
        case 'bike': this.drawBike(el); break;
        case 'lamp': this.drawLamp(el); break;
        case 'bench': this.drawBench(el); break;
        case 'stall': this.drawStall(el); break;
        case 'lantern': this.drawLantern(el); break;
        case 'flag': this.drawFlag(el); break;
        case 'sign': this.drawSign(el); break;
        case 'fountain': this.drawFountain(el); break;
        case 'photoFrame': this.drawPhotoFrame(el); break;
        case 'pier': this.drawPier(el); break;
        default: this.drawHouse(el); break;
      }
    };
