    function pick(rng, list) {
      return list[Math.floor(rng() * list.length) % list.length];
    }

    function buildingTypeFor(city, rng, index, heightBias) {
      const style = city.buildings;
      if (style === 'glass') {
        if (index === 0) return 'glassTower';
        if (index < 3) return 'tower';
        return rng() > 0.55 ? 'shop' : 'house';
      }
      if (style === 'dense') {
        if (index < 2) return 'tower';
        if (index < 5) return 'house';
        return rng() > 0.5 ? 'shop' : 'house';
      }
      if (style === 'redRoof') return rng() > 0.5 ? 'house' : 'shop';
      if (style === 'wood') return rng() > 0.5 ? 'shop' : 'house';
      if (style === 'brick') {
        if (index === 0 && rng() > 0.4) return 'temple';
        return rng() > 0.6 ? 'shop' : 'house';
      }
      if (style === 'white') return rng() > 0.78 ? 'pagoda' : 'house';
      if (style === 'snow') return rng() > 0.72 ? 'dome' : 'house';
      if (style === 'yurt') return 'yurt';
      if (style === 'resort') return 'house';
      return heightBias ? 'tower' : 'house';
    }

    function buildScene(city, seed, variant) {
      const rng = $.rng(seed + (variant || 0) * 977);
      const elements = [];
      const add = (type, x, z, extra) => {
        const el = createElement(type, x, z, extra);
        if (!extra || !extra.material) {
          if (type === 'glassTower' || type === 'tower') el.material = 'glass';
          else if (type === 'house' || type === 'shop' || type === 'stiltHouse') {
            el.material = city.style === 'historic' ? 'brick' : (city.buildings === 'glass' ? 'glass' : 'wood');
          } else if (type === 'wall' || type === 'bridge' || type === 'lighthouse' || type === 'palace' || type === 'dome' || type === 'station') el.material = 'stone';
          else if (type === 'temple' || type === 'pagoda') el.material = 'tile';
        }
        el.variant = Math.floor(rng() * 4);
        elements.push(el);
        return el;
      };
      const jitter = (n) => (rng() - 0.5) * n;
      const scaleFor = (min, max) => min + rng() * (max - min);

      // Hero landmark: the first thing a traveller remembers.
      const heroType = city.landmark;
      const heroColor = heroType === 'temple' ? city.palette.accent : (heroType === 'wall' ? '#9d907a' : city.palette.wall);
      const hero = add(heroType, 0, -7.2, {
        name: city.landmarkName,
        scale: heroType === 'wall' ? 1.2 : 1.15,
        material: city.style === 'historic' ? 'tile' : 'stone',
        color: heroColor,
      });
      hero.isHero = true;

      // Back row: a readable skyline.
      const backXs = [-18.5, -6.2, 6.2, 18.5];
      backXs.forEach((x, i) => {
        const type = i === 1 || i === 2 ? (city.buildings === 'glass' ? 'glassTower' : buildingTypeFor(city, rng, i, true)) : buildingTypeFor(city, rng, i + 4, false);
        add(type, x + jitter(1.4), -17 + jitter(1.4), {
          scale: type === 'glassTower' || type === 'tower' ? scaleFor(0.88, 1.16) : scaleFor(0.78, 1.06),
          material: type === 'glassTower' || type === 'tower' ? 'glass' : (city.material || 'tile'),
          color: city.palette.wall,
        });
      });

      // Side streets frame the view without blocking the landmark.
      add(buildingTypeFor(city, rng, 1, false), -13.2 + jitter(1), -6.5 + jitter(1), { scale: scaleFor(0.7, 0.92), color: city.palette.wall });
      add(buildingTypeFor(city, rng, 2, false), 13.2 + jitter(1), -6.5 + jitter(1), { scale: scaleFor(0.7, 0.92), color: city.palette.wall });
      add(buildingTypeFor(city, rng, 3, false), -19.5, 2 + jitter(1.4), { scale: scaleFor(0.58, 0.8), color: city.palette.wall });
      add(buildingTypeFor(city, rng, 4, false), 19.5, 2 + jitter(1.4), { scale: scaleFor(0.58, 0.8), color: city.palette.wall });

      const isMohe = city.id === 'mohe';
      if (isMohe) {
        add('shop', -11.4, -2.4, { name: '最北邮局', scale: 0.98, color: '#d8b07a', rotation: 0.1 });
        add('shop', 11.5, -2.2, { name: '暖灯小卖部', scale: 0.94, color: '#d79a4e', rotation: -0.12 });
        add('dogSled', 7.2, 3.0, { name: '狗拉雪橇', scale: 1.15, color: '#7a5b43', rotation: -0.25 });
        add('mailbox', -5.6, 5.9, { name: '最北邮筒', scale: 1.05, color: '#b84b3d' });
      }

      // Waterfront / canal edge.
      if (city.water) {
        if (isMohe) {
          add('pier', -4.5, 15.2, { scale: 0.9, color: '#6c5843' });
        } else {
          add('boat', -7 + jitter(3), 20 + jitter(3), { scale: scaleFor(0.75, 1.05), color: city.palette.roof });
          add('boat', 8 + jitter(3), 23 + jitter(3), { scale: scaleFor(0.65, 0.95), color: city.palette.accent });
        }
        if (city.style === 'canal' || city.style === 'waterTown') {
          add('bridge', 4 + jitter(2), 12.4, { scale: 1.0, color: city.palette.roof });
        }
        if (city.style === 'coast' || city.style === 'lake') {
          add('pier', -3, 14.8, { scale: 1.05, color: city.palette.roof });
        }
      }

      // Nature: trees and garden details.
      const treeType = city.trees === 'bamboo' ? 'bamboo' : city.trees === 'palm' ? 'palm' : city.trees === 'pine' ? 'pine' : city.trees === 'willow' ? 'willow' : city.trees === 'flower' ? 'flower' : 'tree';
      const treeSpots = [
        [-22, -8], [-16.5, 8], [-8.5, 9.4], [8.5, 9.8], [16, 8.2], [22, -7.5],
        [-24, -1], [23.5, -2], [-20, -13], [20, -13], [-9.5, -12], [9.5, -12.5],
        [-4.5, 10.4], [5, 10.8], [12.5, -2], [-12.5, -1.5],
      ];
      treeSpots.forEach((pos, i) => {
        if (i > 2 && rng() < 0.18) return;
        const type = isMohe ? 'pine' : (i === 2 || i === 3 ? treeType : (rng() > 0.72 ? treeType : pick(rng, [treeType, 'tree', 'flower'])));
        add(type, pos[0] + jitter(1.6), pos[1] + jitter(1.2), {
          scale: scaleFor(0.72, 1.18),
          color: city.palette.nature,
        });
      });

      // Street furniture: lamps, benches, signs, stalls.
      [-14, -9.5, -5, 5, 9.5, 14].forEach((x, i) => {
        add('lamp', x, 6.8 + (i % 2) * 1.2, { scale: 0.9 + rng() * 0.25, color: '#3e4a50' });
      });
      add('bench', -5.5, 5.2, { scale: 1, color: '#6f5a44', rotation: rng() * 0.6 - 0.3 });
      add('bench', 5.4, 5.0, { scale: 1, color: '#6f5a44', rotation: -0.4 });
      add('sign', -2.9, 7.4, { scale: 0.95, color: city.palette.accent, name: city.name + ' · 旧城路牌' });
      add('stall', -8.4, 4.2, { scale: 0.9, color: city.palette.accent, rotation: 0.25 });
      add('stall', 8.6, 4.0, { scale: 0.88, color: city.palette.roof, rotation: -0.3 });
      add('lantern', -6.2, 1.8, { scale: 0.85, color: '#b9473c' });
      add('lantern', 6.0, 1.6, { scale: 0.85, color: '#b9473c' });
      add('flag', 10.8, 5.8, { scale: 0.85, color: city.palette.accent });
      if (!isMohe) add('fountain', 0, 2.6, { scale: 0.95, color: '#b9c8c8' });

      if (city.id === 'kunming') add('flower', 3.8, 4.1, { scale: 1.2, color: '#d97782' });
      if (city.id === 'hohhot') {
        add('yurt', -12, 4, { scale: 0.75, color: city.palette.wall });
        add('yurt', 13, 3, { scale: 0.7, color: city.palette.wall });
      }

      // People make the square feel inhabited.
      if (isMohe) {
        const group = [
          [-3.8, 3.6, 1.05], [-1.9, 4.4, 0.98], [0.1, 3.9, 1.02], [2.1, 4.6, 0.96],
          [3.9, 3.8, 1.04], [-2.9, 5.8, 0.94], [3.0, 5.9, 1.0],
        ];
        const colors = ['#b85647', '#d8b36a', '#678b88', '#8b6d9d', '#d7c3a2', '#5b7f82', '#b06a55'];
        group.forEach((p, i) => {
          add('person', p[0] + jitter(0.4), p[1] + jitter(0.35), {
            name: i === 0 ? '我' : '旅伴 ' + i,
            scale: p[2],
            color: colors[i],
            rotation: (i - 3) * 0.22,
            variant: i % 4,
          });
        });
        // Other travellers, further back in the snow.
        [[-9.2, 8.6, 0.94], [9.6, 8.9, 0.9], [-6.6, 9.4, 0.96], [6.2, 9.8, 0.92]].forEach((p, i) => {
          add('person', p[0] + jitter(0.5), p[1] + jitter(0.4), {
            name: '游客 ' + (i + 1),
            scale: p[2],
            color: pick(rng, ['#c7d1d6', '#b8c6cc', '#d6c5b1', '#9baebd']),
            rotation: rng() * 6.28,
            variant: (i + 1) % 4,
          });
        });
      } else {
        const peopleSpots = [
          [-4.8, 3.2, 0.95], [-2.1, 4.4, 0.88], [2.6, 3.8, 1.0], [4.9, 4.6, 0.92],
          [-7.2, 6.4, 1.03], [7.4, 6.8, 0.96], [0.4, 7.2, 0.9], [-10.4, 2.6, 0.98],
        ];
        peopleSpots.forEach((p, i) => {
          if (i > 5 && rng() < 0.28) return;
          add(i === 2 ? 'child' : 'person', p[0] + jitter(1), p[1] + jitter(0.9), {
            scale: p[2] * scaleFor(0.94, 1.08),
            color: pick(rng, [city.palette.accent, '#d7c3a2', '#4f6f7a', '#b56b58', '#e0d6c4', '#596b53']),
            rotation: rng() * Math.PI * 2,
          });
        });
        // The person you travelled with: a small, readable human anchor.
        add('person', -1.9, 4.7, {
          name: '同行的你',
          scale: 1.06,
          color: city.palette.accent,
          rotation: 0.4,
          variant: 3,
        });
      }

      // Small lives: cats, dogs, birds, and the odd panda.
      add('cat', 3.2, 6.6, { scale: 0.8, color: '#8b6f55' });
      if (rng() > 0.35) add('dog', -11.2, 5.8, { scale: 0.9, color: '#8b6a4b' });
      add('bird', -12, 13, { scale: 0.8, color: '#4f5b62' });
      add('bird', 9, 15, { scale: 0.62, color: '#4f5b62' });
      if (city.id === 'chengdu') add('panda', 5.8, 1.2, { scale: 1.0, color: '#f0ede4' });

      // Traffic on the edges, never in the pedestrian centre.
      add('car', -16.5, 4.4, { scale: 0.9, color: pick(rng, ['#9f4d42', '#405d6b', '#d8c6a4']), rotation: Math.PI / 2 + jitter(0.2) });
      add(rng() > 0.5 ? 'bus' : 'car', 17.2, 4.0, { scale: 0.88, color: pick(rng, ['#4f7280', '#b56b52']), rotation: -Math.PI / 2 + jitter(0.2) });
      add('bike', -7.8, 8.2, { scale: 0.9, color: '#526d6b', rotation: 0.4 });

      // Memory frame: the bridge between the log and the 3D scene.
      add('photoFrame', 5.8, 7.6, { scale: 1.0, name: '记忆相框', rotation: -0.18, photoId: null });

      return elements;
    }

    function ensureScenePhotos(trip) {
      if (!trip || !trip.photos || !trip.photos.length) return trip;
      const frame = (trip.elements || []).find((e) => e.type === 'photoFrame');
      if (frame && !frame.photoId) frame.photoId = trip.photos[0].id;
      return trip;
    }

    function scenePhotoIds(trip) {
      return new Set((trip.photos || []).map((p) => p.id));
    }

    function elementCountByCategory(elements) {
      const counts = {};
      ELEMENT_CATEGORIES.forEach((c) => { counts[c] = 0; });
      (elements || []).forEach((e) => {
        const t = TYPE_BY_ID[e.type];
        const cat = t ? t.cat : '装饰';
        counts[cat] = (counts[cat] || 0) + 1;
      });
      return counts;
    }
