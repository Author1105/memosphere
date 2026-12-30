    SceneRenderer.prototype.drawLamp = function drawLamp(el) {
      const s = el.scale || 1;
      const base = el.color || '#3e4a50';
      const h = 3.3 * s;
      this.addBox(el, el.x, 0, el.z, 0.16 * s, h, 0.16 * s, base, { windows: false, outline: false });
      const armDir = el.variant % 2 ? 1 : -1;
      const armEnd = this._point(el.x, el.z, el.rotation || 0, 0.28 * s * armDir, 0, 0);
      this.addLine({ x: el.x, y: h * 0.97, z: el.z }, { x: armEnd.x, y: h * 0.97, z: armEnd.z }, base, 0.8, { elemId: el.id, noHit: true });
      const lampX = armEnd.x;
      const lampZ = armEnd.z;
      this.addSprite(lampX, h * 0.78, lampZ, 0.34 * s, 0.42 * s, (g, cx, bottom, w, sh) => {
        g.fillStyle = this.night > 0.2 ? '#ffe0a1' : '#e9e0ca';
        g.beginPath();
        g.moveTo(cx - w * 0.34, bottom - sh * 0.72);
        g.lineTo(cx + w * 0.34, bottom - sh * 0.72);
        g.lineTo(cx + w * 0.22, bottom - sh * 0.06);
        g.lineTo(cx - w * 0.22, bottom - sh * 0.06);
        g.closePath();
        g.fill();
        g.fillStyle = base;
        g.fillRect(cx - w * 0.4, bottom - sh * 0.8, w * 0.8, sh * 0.1);
      }, { elemId: el.id });
      if (this.night > 0.2) {
        this.addEllipse(lampX, h * 0.85, lampZ, 0.5 * s, 0.24 * s, 'rgba(255,218,140,.2)', { elemId: el.id, alpha: 0.8 });
        this.addEllipse(lampX, 0.05, lampZ, 1.3 * s, 0.42 * s, 'rgba(255,210,120,.13)', { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawBench = function drawBench(el) {
      const s = el.scale || 1;
      const wood = el.color || '#6f5a44';
      const rot = el.rotation || 0;
      this.addBox(el, el.x, 0.36, el.z, 1.8 * s, 0.1, 0.52 * s, wood, { rotation: rot, windows: false });
      this.addBox(el, this._point(el.x, el.z, rot, 0, 0, -0.22).x, 0.46, this._point(el.x, el.z, rot, 0, 0, -0.22).z, 1.8 * s, 0.48, 0.08, $.shade(wood, -0.12), { rotation: rot, windows: false });
      for (let i = -1; i <= 1; i += 2) {
        const p = this._point(el.x, el.z, rot, i * 0.7 * s, 0, 0);
        this.addBox(el, p.x, 0, p.z, 0.09, 0.38, 0.44 * s, '#4a4b47', { rotation: rot, windows: false });
      }
    };

    SceneRenderer.prototype.drawStall = function drawStall(el) {
      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const accent = el.color || this.city.palette.accent;
      this.addBox(el, el.x, 0, el.z, 2.4 * s, 0.82 * s, 1.1 * s, '#7d5b41', { rotation: rot, windows: false, outline: true });
      this.addBox(el, el.x, 0.82, el.z - 0.1, 2.2 * s, 0.12, 0.92 * s, '#d8c7a8', { rotation: rot, windows: false });
      // Striped canopy.
      for (let i = 0; i < 5; i += 1) {
        const x0 = -1.2 + i * 0.48;
        const p = [
          this._point(el.x, el.z, rot, x0, 2.15 * s, 0.62 * s),
          this._point(el.x, el.z, rot, x0 + 0.48, 2.15 * s, 0.62 * s),
          this._point(el.x, el.z, rot, x0 + 0.48, 1.95 * s, 0.62 * s),
          this._point(el.x, el.z, rot, x0, 1.95 * s, 0.62 * s),
        ];
        this.addPoly(p, i % 2 ? '#efe3cb' : accent, { alpha: 0.95, elemId: el.id, stroke: 'rgba(44,32,24,.16)', lineWidth: 0.4 });
      }
      for (let i = -1; i <= 1; i += 2) {
        const p = this._point(el.x, el.z, rot, i * 1.1 * s, 0, 0.5 * s);
        this.addBox(el, p.x, 0, p.z, 0.07, 2.0 * s, 0.07, '#6d513d', { rotation: rot, windows: false, outline: false });
      }
      // Goods: little colourful boxes and bowls.
      const goods = ['#c95b4d', '#d9b25c', '#7f9866', '#d7c2a1', '#8d5f56'];
      for (let i = 0; i < 5; i += 1) {
        const p = this._point(el.x, el.z, rot, -0.8 + i * 0.4, 0.84, 0.2);
        this.addBox(el, p.x, 0.84, p.z, 0.28, 0.14 + (i % 2) * 0.08, 0.28, goods[i], { rotation: rot, windows: false });
      }
      this.addTextSprite(el.x, 2.3 * s, el.z + 0.3, el.name || '小摊', '#f6dfb3', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawLantern = function drawLantern(el) {
      const s = el.scale || 1;
      const pole = el.color || '#5d3b2e';
      this.addBox(el, el.x, 0, el.z, 0.12, 2.5 * s, 0.12, '#5a4032', { windows: false, outline: false });
      this.addLine({ x: el.x, y: 2.5 * s, z: el.z }, { x: el.x + 0.38 * s, y: 2.5 * s, z: el.z }, '#5a4032', 0.8, { elemId: el.id, noHit: true });
      const lx = el.x + 0.38 * s;
      this.addSprite(lx, 1.95 * s, el.z, 0.58 * s, 0.72 * s, (g, cx, bottom, w, h) => {
        const glow = this.night > 0.15;
        if (glow) {
          const grad = g.createRadialGradient(cx, bottom - h * 0.5, 1, cx, bottom - h * 0.5, w * 1.4);
          grad.addColorStop(0, 'rgba(255,190,110,.35)');
          grad.addColorStop(1, 'rgba(255,190,110,0)');
          g.fillStyle = grad;
          g.fillRect(cx - w * 1.5, bottom - h * 1.4, w * 3, h * 2.2);
        }
        g.fillStyle = glow ? '#ffb36d' : '#c14f42';
        g.beginPath();
        g.ellipse(cx, bottom - h * 0.45, w * 0.32, h * 0.34, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#e6c47a';
        g.fillRect(cx - w * 0.18, bottom - h * 0.8, w * 0.36, h * 0.08);
        g.strokeStyle = '#e6c47a';
        g.lineWidth = 0.8;
        g.beginPath();
        g.moveTo(cx, bottom - h * 0.12);
        g.lineTo(cx, bottom - h * 0.02);
        g.stroke();
      }, { elemId: el.id });
      if (this.night > 0.2) this.addEllipse(lx, 0.05, el.z, 1.0 * s, 0.35 * s, 'rgba(255,180,100,.12)', { elemId: el.id });
    };

    SceneRenderer.prototype.drawFlag = function drawFlag(el) {
      const s = el.scale || 1;
      const h = 3.6 * s;
      const color = el.color || this.city.palette.accent;
      this.addBox(el, el.x, 0, el.z, 0.09, h, 0.09, '#d8cdb8', { windows: false, outline: false });
      const wave = Math.sin(this.clock * 2 + $.hash(el.id) % 6) * 0.16;
      const cloth = [
        { x: el.x + 0.05, y: h - 0.05, z: el.z },
        { x: el.x + 0.95 * s, y: h - 0.12 + wave, z: el.z + 0.1 },
        { x: el.x + 1.0 * s, y: h - 0.8 + wave * 0.6, z: el.z },
        { x: el.x + 0.05, y: h - 0.75, z: el.z },
      ];
      this.addPoly(cloth, color, { alpha: 0.88, elemId: el.id, stroke: 'rgba(40,20,20,.12)', lineWidth: 0.4 });
      this.addLine({ x: el.x, y: h - 0.75, z: el.z }, { x: el.x + 0.3 * s, y: h - 1.2 + wave * 0.4, z: el.z }, color, 0.8, { alpha: 0.55, elemId: el.id, noHit: true });
    };

    SceneRenderer.prototype.drawSign = function drawSign(el) {
      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const h = 1.9 * s;
      this.addBox(el, el.x, 0, el.z, 0.1, h, 0.1, '#5c5043', { windows: false, outline: false });
      const boardY = h;
      this.addBox(el, el.x, boardY, el.z, 1.15 * s, 0.55 * s, 0.1, '#efe1c7', { rotation: rot, windows: false, outline: true });
      const text = el.name || '旧城路牌';
      this.addTextSprite(el.x, boardY + 0.16 * s, el.z + 0.08, text, '#5b4b3a', 9, { elemId: el.id });
      this.addLine({ x: el.x, y: boardY + 0.48 * s, z: el.z + 0.06 }, { x: el.x + 0.8 * s, y: boardY + 0.35 * s, z: el.z + 0.06 }, '#8b6e4e', 0.9, { alpha: 0.7, elemId: el.id, noHit: true });
    };

    SceneRenderer.prototype.drawFountain = function drawFountain(el) {
      const s = el.scale || 1;
      const r = 1.7 * s;
      this.addEllipse(el.x, 0.18, el.z, r, r * 0.5, '#bcc7c3', { elemId: el.id, stroke: 'rgba(60,74,78,.2)' });
      this.addEllipse(el.x, 0.27, el.z, r * 0.84, r * 0.4, $.mix(this.city.palette.water, '#d8e6e5', 0.36), { elemId: el.id });
      this.addEllipse(el.x, 0.35, el.z, r * 0.34, r * 0.16, '#d7ded7', { elemId: el.id });
      for (let i = 0; i < 7; i += 1) {
        const a = (i / 7) * Math.PI * 2;
        const sx = el.x + Math.cos(a) * 0.4;
        const sz = el.z + Math.sin(a) * 0.22;
        const height = 1.35 + Math.sin(this.clock * 1.5 + i) * 0.18;
        this.addLine({ x: sx, y: 0.32, z: sz }, { x: sx + Math.cos(a) * 0.3, y: height, z: sz + Math.sin(a) * 0.2 }, 'rgba(210,236,238,.65)', 1, { alpha: 0.72, elemId: el.id, noHit: true });
        this.addEllipse(sx + Math.cos(a) * 0.35, height, sz + Math.sin(a) * 0.22, 0.035, 0.035, 'rgba(238,250,250,.85)', { elemId: el.id });
      }
      this.addSprite(el.x, 0.45, el.z, r * 1.2, 0.18, (g, cx, bottom, w, h) => {
        g.fillStyle = 'rgba(255,255,255,.18)';
        g.beginPath();
        g.ellipse(cx, bottom, w * 0.5, h * 0.3, 0, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawMailbox = function drawMailbox(el) {
      const s = el.scale || 1;
      const red = el.color || '#b84b3d';
      this.addBox(el, el.x, 0, el.z, 0.16 * s, 0.75 * s, 0.16 * s, '#4f4a43', { windows: false, outline: false });
      this.addBox(el, el.x, 0.72 * s, el.z, 0.68 * s, 0.8 * s, 0.5 * s, red, { windows: false, outline: true });
      this.addBox(el, el.x, 1.52 * s, el.z, 0.78 * s, 0.12 * s, 0.6 * s, $.shade(red, -0.16), { windows: false, outline: false });
      this.addBox(el, el.x, 0.86 * s, el.z + 0.255 * s, 0.4 * s, 0.07 * s, 0.02, '#2f2a26', { windows: false, outline: false });
      this.addTextSprite(el.x, 1.3 * s, el.z + 0.28, '邮', '#f8e6c4', 11, { elemId: el.id });
      this.addSprite(el.x, 1.64 * s, el.z, 0.82 * s, 0.22 * s, (g, cx, bottom, w, h) => {
        g.fillStyle = 'rgba(246,250,253,.9)';
        g.beginPath();
        g.ellipse(cx, bottom - h * 0.25, w * 0.45, h * 0.28, 0, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
      if (this.night > 0.2) this.addEllipse(el.x, 0.06, el.z, 0.8 * s, 0.28 * s, 'rgba(255,196,110,.14)', { elemId: el.id });
    };

    SceneRenderer.prototype.drawPhotoFrame = function drawPhotoFrame(el) {
      const s = el.scale || 1;
      const photo = el.photoId ? this.photoMap.get(el.photoId) : null;
      const img = el.photoId ? this.photoImages.get(el.photoId) : null;
      const w = 1.9 * s;
      const h = 2.2 * s;
      // Easel legs.
      const rot = el.rotation || 0;
      for (let i = -1; i <= 1; i += 2) {
        const p = this._point(el.x, el.z, rot, i * 0.58 * s, 0, 0);
        this.addLine({ x: p.x, y: 0, z: p.z }, { x: el.x + i * 0.72 * s, y: h * 0.95, z: el.z }, '#6e5139', 0.9, { elemId: el.id, noHit: true });
      }
      this.addSprite(el.x, 0, el.z, w, h, (g, cx, bottom, sw, sh) => {
        if (this.night > 0.18) {
          const glow = g.createRadialGradient(cx, bottom - sh * 0.55, 2, cx, bottom - sh * 0.55, sw * 0.9);
          glow.addColorStop(0, 'rgba(255,214,150,.16)');
          glow.addColorStop(1, 'rgba(255,214,150,0)');
          g.fillStyle = glow;
          g.fillRect(cx - sw, bottom - sh * 1.2, sw * 2, sh * 1.3);
        }
        const fw = sw * 0.82;
        const fh = sh * 0.76;
        const x = cx - fw / 2;
        const y = bottom - sh * 0.9;
        g.save();
        g.shadowColor = 'rgba(8,12,16,.34)';
        g.shadowBlur = 10;
        g.fillStyle = '#efe3cb';
        g.fillRect(x - 4, y - 4, fw + 8, fh + 8);
        g.restore();
        g.fillStyle = '#c8b18a';
        g.fillRect(x - 1, y - 1, fw + 2, fh + 2);
        if (img && img.complete && img.naturalWidth) {
          const ratio = img.naturalWidth / img.naturalHeight;
          let iw = fw;
          let ih = fh;
          if (iw / ih > ratio) iw = ih * ratio; else ih = iw / ratio;
          g.save();
          g.beginPath();
          g.rect(x, y, fw, fh);
          g.clip();
          g.drawImage(img, x + (fw - iw) / 2, y + (fh - ih) / 2, iw, ih);
          g.restore();
        } else {
          g.fillStyle = '#e7ddca';
          g.fillRect(x, y, fw, fh);
          g.strokeStyle = 'rgba(90,76,58,.45)';
          g.setLineDash([3, 3]);
          g.strokeRect(x + 4, y + 4, fw - 8, fh - 8);
          g.setLineDash([]);
          g.fillStyle = '#7d6b53';
          g.font = '500 ' + Math.max(8, sh * 0.06) + 'px "Microsoft YaHei", sans-serif';
          g.textAlign = 'center';
          g.fillText('放入一张照片', cx, y + fh * 0.54);
        }
        g.fillStyle = 'rgba(31,38,38,.62)';
        g.font = '500 ' + Math.max(8, sh * 0.052) + 'px "Microsoft YaHei", "PingFang SC", sans-serif';
        g.textAlign = 'center';
        const caption = photo && photo.caption ? photo.caption : (el.name || '记忆相框');
        g.fillText(caption.length > 22 ? caption.slice(0, 22) + '…' : caption, cx, bottom - sh * 0.02);
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawPier = function drawPier(el) {
      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const w = 7 * s;
      const d = 2.8 * s;
      this.addBox(el, el.x, 0.16, el.z, w, 0.2, d, el.color || '#8b7053', { rotation: rot, windows: false, outline: true });
      for (let i = -3; i <= 3; i += 1) {
        const p = this._point(el.x, el.z, rot, i * (w / 7), 0, d / 2 - 0.15);
        this.addBox(el, p.x, 0, p.z, 0.17, 1.05, 0.17, '#5f4632', { rotation: rot, windows: false, outline: false });
        const p2 = this._point(el.x, el.z, rot, i * (w / 7), 0, -d / 2 + 0.15);
        this.addBox(el, p2.x, 0, p2.z, 0.17, 1.05, 0.17, '#5f4632', { rotation: rot, windows: false, outline: false });
      }
      this.addTextSprite(el.x, 0.5, el.z, el.name || '木栈桥', 'rgba(255,235,196,.8)', 10, { elemId: el.id, alpha: 0 });
    };
