    const LEFT_TABS = [
      { id: 'elements', label: '元素', icon: 'layers' },
      { id: 'light', label: '光影', icon: 'sun' },
      { id: 'journey', label: '手记', icon: 'book' },
      { id: 'map', label: '地图', icon: 'map' },
      { id: 'photos', label: '相册', icon: 'camera' },
      { id: 'feedback', label: '反馈', icon: 'message' },
    ];

    function MemoSphereApp() {
      const [data, setData] = useState(loadState);
      const [tab, setTab] = useState('elements');
      const [catalogCat, setCatalogCat] = useState('建筑');
      const [query, setQuery] = useState('');
      const [selectedId, setSelectedId] = useState(null);
      const [toast, setToast] = useState(null);
      const [stats, setStats] = useState({ fps: 60, calls: 0, elements: 0, dpr: 1 });
      const [addOpen, setAddOpen] = useState(false);
      const [leftOpen, setLeftOpen] = useState(false);
      const [lightbox, setLightbox] = useState(null);
      const [confirmState, setConfirmState] = useState(null);
      const [uploadBusy, setUploadBusy] = useState(false);
      const [flashKey, setFlashKey] = useState(0);
      const [fullscreen, setFullscreen] = useState(false);
      const [moveMode, setMoveMode] = useState(false);
      const [presenting, setPresenting] = useState(false);

      const stageRef = useRef(null);
      const canvasRef = useRef(null);
      const rendererRef = useRef(null);
      const importRef = useRef(null);
      const toastTimer = useRef(null);
      const saveFailed = useRef(false);
      const autoRotateBefore = useRef(false);
      const stateJsonRef = useRef('');

      const trips = useMemo(function () {
        return data.trips.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
      }, [data.trips]);
      const trip = data.trips.find(function (t) { return t.id === data.activeTripId; }) || trips[0];
      const city = CITY_BY_ID[trip.cityId] || CITIES[0];
      const photos = trip.photos || [];
      const elements = trip.elements || [];
      const selected = elements.find(function (e) { return e.id === selectedId; }) || null;
      const weather = WEATHERS.find(function (w) { return w.id === trip.weather; }) || WEATHERS[0];
      const quality = QUALITY[data.settings.quality] || QUALITY.high;
      const currentIndex = trips.findIndex(function (t) { return t.id === trip.id; });
      const kelvin = $.kelvinRgb(trip.temperature || 4300);

      const latest = useRef(null);
      latest.current = { trip, settings: data.settings };

      const notify = useCallback(function (message, error) {
        setToast({ message, error: !!error });
        if (toastTimer.current) window.clearTimeout(toastTimer.current);
        toastTimer.current = window.setTimeout(function () { setToast(null); }, 3400);
      }, []);

      useEffect(function () {
        return function () { if (toastTimer.current) window.clearTimeout(toastTimer.current); };
      }, []);

      useEffect(function () {
        const timer = window.setTimeout(function () {
          const serialized = JSON.stringify(data);
          stateJsonRef.current = serialized;
          const result = persistState(data);
          if (!result.ok && !saveFailed.current) {
            saveFailed.current = true;
            notify(result.message, true);
          } else if (result.ok) {
            saveFailed.current = false;
          }
        }, 420);
        return function () { window.clearTimeout(timer); };
      }, [data, notify]);

      useEffect(function () {
        function onStorage(e) {
          if (e.key !== STORAGE_KEY || !e.newValue) return;
          if (e.newValue === stateJsonRef.current) return;
          try {
            const next = normalizeState(JSON.parse(e.newValue));
            stateJsonRef.current = e.newValue;
            setData(next);
          } catch (err) {
            console.error('[MemoSphere] cross-window sync failed', err);
          }
        }
        window.addEventListener('storage', onStorage);
        return function () { window.removeEventListener('storage', onStorage); };
      }, []);

      useLayoutEffect(function () {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const renderer = new SceneRenderer(canvas);
        rendererRef.current = renderer;
        renderer.setStatsListener(function (next) { setStats(next); });
        renderer.onSelect = function (id) { setSelectedId(id); setTab('elements'); setLeftOpen(true); };
        renderer.onElementMove = function (id, x, z) { updateElement(id, { x, z }); };
        const first = latest.current;
        renderer.setScene(first.trip, first.settings, { instant: true });
        renderer.start();
        let observer = null;
        if (window.ResizeObserver && stageRef.current) {
          observer = new ResizeObserver(function () { renderer.resize(); });
          observer.observe(stageRef.current);
        }
        function onResize() { renderer.resize(); }
        function onFullscreen() { setFullscreen(!!document.fullscreenElement); }
        window.addEventListener('resize', onResize);
        document.addEventListener('fullscreenchange', onFullscreen);
        return function () {
          if (observer) observer.disconnect();
          window.removeEventListener('resize', onResize);
          document.removeEventListener('fullscreenchange', onFullscreen);
          renderer.destroy();
          rendererRef.current = null;
        };
      }, []);

      useEffect(function () {
        const renderer = rendererRef.current;
        if (!renderer) return;
        renderer.setScene(trip, data.settings);
      }, [trip, data.settings]);

      useEffect(function () {
        if (rendererRef.current) rendererRef.current.setSelected(selectedId);
      }, [selectedId]);

      useEffect(function () {
        if (rendererRef.current) rendererRef.current.setMoveMode(moveMode);
      }, [moveMode]);

      useEffect(function () {
        if (rendererRef.current) rendererRef.current.resize();
      }, [data.settings.quality]);

      useEffect(function () {
        if (!presenting) return undefined;
        const timer = window.setInterval(function () {
          setSelectedId(null);
          setData(function (prev) {
            const ordered = prev.trips.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
            if (!ordered.length) return prev;
            const index = ordered.findIndex(function (t) { return t.id === prev.activeTripId; });
            const next = ordered[(index + 1 + ordered.length) % ordered.length];
            return Object.assign({}, prev, { activeTripId: next.id });
          });
          setFlashKey(function (k) { return k + 1; });
        }, 7600);
        return function () { window.clearInterval(timer); };
      }, [presenting]);

      function togglePresenting() {
        if (presenting) {
          setPresenting(false);
          setSettings({ autoRotate: autoRotateBefore.current });
          notify('已停止旅程放映');
        } else {
          autoRotateBefore.current = !!data.settings.autoRotate;
          setSettings({ autoRotate: true });
          setPresenting(true);
          notify('旅程放映开始 · 每 7.6 秒前往下一个时间节点');
        }
      }

      useEffect(function () {
        function onKey(e) {
          if (e.defaultPrevented) return;
          const target = e.target;
          if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
          if (e.key === 'ArrowLeft' && currentIndex > 0) {
            e.preventDefault();
            selectTrip(trips[currentIndex - 1].id);
          } else if (e.key === 'ArrowRight' && currentIndex < trips.length - 1) {
            e.preventDefault();
            selectTrip(trips[currentIndex + 1].id);
          } else if (e.key === 'Escape') {
            setLeftOpen(false);
            setSelectedId(null);
          }
        }
        window.addEventListener('keydown', onKey);
        return function () { window.removeEventListener('keydown', onKey); };
      }, [currentIndex, trips, selectedId]);

      function updateTrip(patch) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, patch, { updatedAt: new Date().toISOString() });
            }),
          });
        });
      }

      function updateElement(id, patch) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, {
                elements: (t.elements || []).map(function (e) { return e.id === id ? Object.assign({}, e, patch) : e; }),
                updatedAt: new Date().toISOString(),
              });
            }),
          });
        });
      }

      function selectTrip(id) {
        if (!id || id === trip.id) return;
        setSelectedId(null);
        setData(function (prev) { return Object.assign({}, prev, { activeTripId: id }); });
        setFlashKey(function (k) { return k + 1; });
        setLeftOpen(false);
      }

      function changeCity(cityId) {
        const nextCity = CITY_BY_ID[cityId];
        if (!nextCity || cityId === trip.cityId) return;
        setSelectedId(null);
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              const seed = (t.seed || 1) + 17;
              const nextElements = buildScene(nextCity, seed, 0);
              const frame = nextElements.find(function (e) { return e.type === 'photoFrame'; });
              if (frame && t.photos && t.photos[0]) frame.photoId = t.photos[0].id;
              return Object.assign({}, t, {
                cityId,
                seed,
                hour: nextCity.bestHour,
                weather: nextCity.bestWeather,
                elements: nextElements,
                updatedAt: new Date().toISOString(),
              });
            }),
          });
        });
        setFlashKey(function (k) { return k + 1; });
        notify('场景已迁徙到「' + nextCity.name + '」');
      }

      function regenerateScene() {
        setConfirmState({
          title: '重新生成这座城？',
          message: '当前节点里的元素改动会被替换，旅行手记和照片会保留。',
          confirmText: '重新生成',
          onConfirm: function () {
            setConfirmState(null);
            setSelectedId(null);
            setData(function (prev) {
              return Object.assign({}, prev, {
                trips: prev.trips.map(function (t) {
                  if (t.id !== prev.activeTripId) return t;
                  const seed = (t.seed || 1) + Math.floor(Math.random() * 900) + 13;
                  const nextElements = buildScene(city, seed, 0);
                  const frame = nextElements.find(function (e) { return e.type === 'photoFrame'; });
                  if (frame && t.photos && t.photos[0]) frame.photoId = t.photos[0].id;
                  return Object.assign({}, t, { seed, elements: nextElements, updatedAt: new Date().toISOString() });
                }),
              });
            });
            setFlashKey(function (k) { return k + 1; });
            notify('已生成一版新的「' + city.name + '」');
          },
        });
      }

      function addTrip(form) {
        const created = createTrip(form.cityId, form.date, form.title, {
          hour: form.hour,
          weather: form.weather,
          mood: form.mood,
          notes: form.notes,
          seed: Math.floor(Math.random() * 9999),
        });
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.concat([created]),
            activeTripId: created.id,
          });
        });
        setAddOpen(false);
        setSelectedId(null);
        setFlashKey(function (k) { return k + 1; });
        notify('「' + created.title + '」已加入时间轴');
      }

      function requestDeleteTrip(id) {
        const target = data.trips.find(function (t) { return t.id === id; }) || trip;
        if (trips.length <= 1) {
          notify('至少保留一个时间节点。', true);
          return;
        }
        const index = trips.findIndex(function (t) { return t.id === target.id; });
        const next = trips[index + 1] || trips[index - 1] || trips.find(function (t) { return t.id !== target.id; });
        setConfirmState({
          title: '删除「' + target.title + '」？',
          message: '这个时间节点的场景、手记和照片会一起从本机移除，无法撤销。',
          confirmText: '删除节点',
          onConfirm: function () {
            setConfirmState(null);
            setData(function (prev) {
              const remaining = prev.trips.filter(function (t) { return t.id !== target.id; });
              return Object.assign({}, prev, {
                trips: remaining,
                activeTripId: prev.activeTripId === target.id ? (next ? next.id : remaining[0].id) : prev.activeTripId,
              });
            });
            if (target.id === trip.id) {
              setSelectedId(null);
              setFlashKey(function (k) { return k + 1; });
            }
            notify('时间节点「' + target.title + '」已删除');
          },
        });
      }

      function deleteTrip() { requestDeleteTrip(trip.id); }

      function addElement(type) {
        const meta = TYPE_BY_ID[type];
        if (!meta) return;
        const angle = Math.random() * Math.PI * 2;
        const radius = 2.8 + Math.random() * 5.6;
        const element = createElement(type, Math.cos(angle) * radius, 3.2 + Math.sin(angle) * radius * 0.55);
        if (type === 'photoFrame' && photos[0]) element.photoId = photos[0].id;
        if (type === 'sign') element.name = '手写路牌';
        if (type === 'flag') element.name = '经幡';
        if (type === 'lamp') element.name = '街灯';
        element.variant = Math.floor(Math.random() * 4);
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, { elements: (t.elements || []).concat([element]), updatedAt: new Date().toISOString() });
            }),
          });
        });
        setSelectedId(element.id);
        notify('已添加「' + meta.name + '」');
      }

      function removeElement(id) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, { elements: (t.elements || []).filter(function (e) { return e.id !== id; }), updatedAt: new Date().toISOString() });
            }),
          });
        });
        setSelectedId(function (current) { return current === id ? null : current; });
        notify('已从场景移除');
      }

      function duplicateElement(element) {
        if (!element) return;
        const copy = Object.assign({}, element, {
          id: $.uid('el'),
          x: element.x + 1.1,
          z: element.z + 1.1,
          name: element.name + ' · 副本',
        });
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, { elements: (t.elements || []).concat([copy]), updatedAt: new Date().toISOString() });
            }),
          });
        });
        setSelectedId(copy.id);
        notify('已复制元素');
      }

      function setSettings(patch) {
        setData(function (prev) { return Object.assign({}, prev, { settings: Object.assign({}, prev.settings, patch) }); });
      }

      function setTheme(theme) {
        setData(function (prev) { return Object.assign({}, prev, { theme }); });
      }

      function applyLightPreset(name) {
        const presets = {
          dawn: { hour: 6.6, temperature: 3500, weather: 'mist' },
          golden: { hour: 17.6, temperature: 3300, weather: 'clear' },
          blue: { hour: 19.4, temperature: 5200, weather: 'clear' },
          midnight: { hour: 22.2, temperature: 2700, weather: 'clear' },
        };
        const p = presets[name];
        if (p) updateTrip(p);
      }

      function appendPhoto(photo) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              const nextPhotos = (t.photos || []).concat([photo]);
              const hasFrame = (t.elements || []).some(function (e) { return e.type === 'photoFrame' && e.photoId; });
              const nextElements = (t.elements || []).map(function (e) {
                if (!hasFrame && e.type === 'photoFrame' && !e.photoId) return Object.assign({}, e, { photoId: photo.id });
                return e;
              });
              return Object.assign({}, t, {
                photos: nextPhotos,
                elements: nextElements,
                coverPhotoId: t.coverPhotoId || photo.id,
                updatedAt: new Date().toISOString(),
              });
            }),
          });
        });
      }

      async function handlePhotoFiles(fileList) {
        const files = Array.from(fileList || []).filter(function (f) { return f.type && f.type.indexOf('image/') === 0; }).slice(0, 8);
        if (!files.length) return;
        setUploadBusy(true);
        let added = 0;
        for (let i = 0; i < files.length; i += 1) {
          try {
            const dataUrl = await resizeImage(files[i], 1000);
            appendPhoto({
              id: $.uid('photo'),
              dataUrl,
              caption: files[i].name.replace(/\.[^.]+$/, '').slice(0, 40) || '旅行照片',
              createdAt: $.today(),
              kind: 'upload',
            });
            added += 1;
          } catch (err) {
            console.error('[MemoSphere] photo import failed', err);
          }
        }
        setUploadBusy(false);
        if (added) notify('已把 ' + added + ' 张照片放进「' + trip.title + '」');
        else notify('这些文件没能读取，换一张 JPG 或 PNG 试试。', true);
      }

      function updatePhoto(id, patch) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, { photos: (t.photos || []).map(function (p) { return p.id === id ? Object.assign({}, p, patch) : p; }) });
            }),
          });
        });
      }

      function removePhoto(id) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              const nextPhotos = (t.photos || []).filter(function (p) { return p.id !== id; });
              return Object.assign({}, t, {
                photos: nextPhotos,
                coverPhotoId: t.coverPhotoId === id ? (nextPhotos[0] ? nextPhotos[0].id : null) : t.coverPhotoId,
                elements: (t.elements || []).map(function (e) { return e.photoId === id ? Object.assign({}, e, { photoId: null }) : e; }),
              });
            }),
          });
        });
        notify('照片已从时间节点移除');
      }

      function addPhotoToScene(photo) {
        if (!photo) return;
        const emptyFrame = elements.find(function (e) { return e.type === 'photoFrame' && !e.photoId; });
        if (emptyFrame) {
          updateElement(emptyFrame.id, { photoId: photo.id });
          setSelectedId(emptyFrame.id);
        } else {
          const frame = createElement('photoFrame', 5.4 + Math.random() * 1.6, 6.2 + Math.random() * 1.4, { photoId: photo.id, name: '记忆相框' });
          frame.variant = 0;
          setData(function (prev) {
            return Object.assign({}, prev, {
              trips: prev.trips.map(function (t) {
                if (t.id !== prev.activeTripId) return t;
                return Object.assign({}, t, { elements: (t.elements || []).concat([frame]) });
              }),
            });
          });
          setSelectedId(frame.id);
        }
        setLightbox(null);
        notify('照片已挂进 3D 场景');
      }

      function exportJson() {
        downloadFile('MemoSphere-' + $.slug(trip.title) + '-' + trip.date + '.json', JSON.stringify(data, null, 2), 'application/json;charset=utf-8');
        notify('旅程备份已导出');
      }

      function exportMarkdown() {
        const lines = ['# MemoSphere · 旅行时间轴', ''];
        trips.forEach(function (t) {
          const c = CITY_BY_ID[t.cityId] || CITIES[0];
          lines.push('## ' + $.dateLabel(t.date) + ' · ' + t.title);
          lines.push('- 地点：' + c.name + '（' + c.province + '）');
          lines.push('- 心情：' + (t.mood || '平静') + ' · 天气：' + (WEATHERS.find(function (w) { return w.id === t.weather; }) || WEATHERS[0]).name);
          lines.push('- 坐标：' + c.lon.toFixed(2) + '°E, ' + c.lat.toFixed(2) + '°N');
          lines.push('');
          lines.push(t.notes || '（这一页还没有手记）');
          lines.push('');
          if (t.photos && t.photos.length) lines.push('照片：' + t.photos.length + ' 张（见 JSON 备份中的 dataUrl 或插件内相册）');
          lines.push('');
        });
        downloadFile('MemoSphere-旅行手记.md', lines.join('\n'), 'text/markdown;charset=utf-8');
        notify('旅行手记已导出为 Markdown');
      }

      function exportFeedback() {
        if (!data.feedbacks.length) {
          notify('还没有收到反馈。', true);
          return;
        }
        downloadFile('MemoSphere-体验反馈.json', JSON.stringify(data.feedbacks, null, 2), 'application/json;charset=utf-8');
        notify('反馈已导出');
      }

      function handleImport(e) {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file) return;
        if (file.size > 30 * 1024 * 1024) {
          notify('备份文件超过 30MB，浏览器可能会很吃力。', true);
          return;
        }
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const next = normalizeState(JSON.parse(String(reader.result)));
            setData(next);
            setSelectedId(null);
            setFlashKey(function (k) { return k + 1; });
            notify('旅程备份已载入');
          } catch (err) {
            console.error('[MemoSphere] import failed', err);
            notify('这个文件不是有效的 MemoSphere 备份。', true);
          }
        };
        reader.onerror = function () { notify('备份读取失败。', true); };
        reader.readAsText(file);
      }

      function snapshot() {
        const renderer = rendererRef.current;
        if (!renderer) return;
        const dataUrl = renderer.snapshot();
        if (!dataUrl) {
          notify('场景快照生成失败。', true);
          return;
        }
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'MemoSphere-' + $.slug(trip.title) + '.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        notify('场景快照已保存为 PNG');
      }

      function toggleFullscreen() {
        if (!stageRef.current) return;
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(function () {});
        } else if (stageRef.current.requestFullscreen) {
          stageRef.current.requestFullscreen().catch(function () { notify('当前环境不允许全屏。', true); });
        }
      }

      function submitFeedback(entry) {
        setData(function (prev) { return Object.assign({}, prev, { feedbacks: [entry].concat(prev.feedbacks || []) }); });
        notify('已收下这份反馈，谢谢你。');
      }

      function selectElement(id) {
        setSelectedId(id);
        setLeftOpen(true);
      }

      const catalogTypes = ELEMENT_CATALOG.filter(function (t) { return t.cat === catalogCat; });
      const filteredElements = elements.filter(function (el) {
        if (!query.trim()) return true;
        const meta = TYPE_BY_ID[el.type] || {};
        const hay = (el.name || '') + ' ' + (meta.name || '') + ' ' + el.type;
        return hay.toLowerCase().indexOf(query.trim().toLowerCase()) >= 0;
      });

      function renderElementsTab() {
        return h('div', null,
          h(Section, { title: '添加元素', hint: '点击即放入场景' },
            h('div', { className: 'ms-chip-row', style: { marginBottom: '8px' } },
              ELEMENT_CATEGORIES.map(function (cat) {
                return h('button', {
                  key: cat, type: 'button',
                  className: 'ms-chip' + (catalogCat === cat ? ' is-active' : ''),
                  onClick: function () { setCatalogCat(cat); },
                }, cat);
              })
            ),
            h('div', { className: 'ms-palette-grid' },
              catalogTypes.map(function (t) {
                return h('button', { key: t.type, type: 'button', className: 'ms-palette-btn', onClick: function () { addElement(t.type); }, title: '添加' + t.name },
                  h('span', { className: 'ms-ico' }, h(Icon, { name: TYPE_ICONS[t.type] || 'box', size: 15 })),
                  h('span', null, t.name)
                );
              })
            )
          ),
          h(Section, { title: '场景图层', hint: elements.length + ' 件元素' },
            h('input', {
              className: 'ms-input', value: query, onChange: function (e) { setQuery(e.target.value); },
              placeholder: '搜索场景元素…', style: { marginBottom: '6px' },
            }),
            filteredElements.length ? h('div', { className: 'ms-layer-list' },
              filteredElements.map(function (el) {
                const meta = TYPE_BY_ID[el.type] || { name: el.type };
                return h('div', {
                  key: el.id,
                  className: 'ms-layer' + (el.id === selectedId ? ' is-selected' : ''),
                  role: 'button', tabIndex: 0,
                  onClick: function () { selectElement(el.id); },
                  onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectElement(el.id); } },
                },
                h('span', { className: 'ms-layer-ico' }, h(Icon, { name: TYPE_ICONS[el.type] || 'box', size: 13 })),
                h('span', { className: 'ms-layer-copy' },
                  h('span', { className: 'ms-layer-name' }, el.name || meta.name),
                  h('span', { className: 'ms-layer-meta' }, meta.name + ' · x ' + Number(el.x).toFixed(1) + ' / z ' + Number(el.z).toFixed(1))
                ),
                h('button', {
                  type: 'button', className: 'ms-layer-del', title: '删除',
                  onClick: function (e) { e.stopPropagation(); removeElement(el.id); },
                }, h(Icon, { name: 'trash', size: 11 }))
                );
              })
            ) : h('div', { className: 'ms-empty' }, '没有找到匹配的元素。'),
            selected ? h('div', { className: 'ms-inspector' },
              h('div', { className: 'ms-inspector-head' },
                h('div', { className: 'ms-inspector-name' }, selected.name || (TYPE_BY_ID[selected.type] || {}).name || '场景元素'),
                h('div', { className: 'ms-inspector-actions' },
                  h('button', { type: 'button', className: 'ms-icon-btn', style: { width: '25px', height: '25px' }, title: '聚焦', onClick: function () { if (rendererRef.current) rendererRef.current.focusElement(selected); } }, h(Icon, { name: 'target', size: 12 })),
                  h('button', { type: 'button', className: 'ms-icon-btn', style: { width: '25px', height: '25px' }, title: '复制', onClick: function () { duplicateElement(selected); } }, h(Icon, { name: 'copy', size: 12 })),
                  h('button', { type: 'button', className: 'ms-icon-btn', style: { width: '25px', height: '25px' }, title: '删除', onClick: function () { removeElement(selected.id); } }, h(Icon, { name: 'trash', size: 12 }))
                )
              ),
              h(Field, { label: '名称' },
                h('input', { className: 'ms-input', value: selected.name || '', onChange: function (e) { updateElement(selected.id, { name: e.target.value }); } })
              ),
              h('div', { className: 'ms-row' },
                h(Field, { label: 'X', em: Number(selected.x).toFixed(1) },
                  h('input', { className: 'ms-range', type: 'range', min: -28, max: 28, step: 0.1, value: selected.x, onChange: function (e) { updateElement(selected.id, { x: Number(e.target.value) }); } })
                ),
                h(Field, { label: 'Z', em: Number(selected.z).toFixed(1) },
                  h('input', { className: 'ms-range', type: 'range', min: -24, max: 24, step: 0.1, value: selected.z, onChange: function (e) { updateElement(selected.id, { z: Number(e.target.value) }); } })
                )
              ),
              h('div', { className: 'ms-row' },
                h(Field, { label: '缩放', em: Number(selected.scale).toFixed(2) + '×' },
                  h('input', { className: 'ms-range', type: 'range', min: 0.45, max: 2.1, step: 0.01, value: selected.scale, onChange: function (e) { updateElement(selected.id, { scale: Number(e.target.value) }); } })
                ),
                h(Field, { label: '朝向', em: Math.round((selected.rotation || 0) * 180 / Math.PI) + '°' },
                  h('input', { className: 'ms-range', type: 'range', min: -180, max: 180, step: 1, value: Math.round((selected.rotation || 0) * 180 / Math.PI), onChange: function (e) { updateElement(selected.id, { rotation: Number(e.target.value) * Math.PI / 180 }); } })
                )
              ),
              h(Field, { label: '颜色', em: '材质与灯光会改变它' },
                h('div', { className: 'ms-swatch-row' },
                  [selected.color || city.palette.accent, city.palette.wall, city.palette.accent, city.palette.nature, city.palette.roof, '#d9c6a3', '#9d4d43', '#5b7f82', '#202a30', '#f1e8d7'].map(function (color, i) {
                    return h('button', {
                      key: color + i, type: 'button',
                      className: 'ms-swatch' + ((selected.color || city.palette.accent) === color ? ' is-active' : ''),
                      style: { background: color },
                      title: color,
                      onClick: function () { updateElement(selected.id, { color }); },
                    });
                  }),
                  h('input', { className: 'ms-color-input', type: 'color', value: selected.color || city.palette.accent, onChange: function (e) { updateElement(selected.id, { color: e.target.value }); }, 'aria-label': '自定义颜色' })
                )
              ),
              h(Field, { label: '材质' },
                h('select', { className: 'ms-select', value: selected.material || 'tile', onChange: function (e) { updateElement(selected.id, { material: e.target.value }); } },
                  MATERIALS.map(function (m) { return h('option', { key: m.id, value: m.id }, m.name); })
                )
              ),
              selected.type === 'photoFrame' ? h(Field, { label: '相框中的照片' },
                h('select', {
                  className: 'ms-select', value: selected.photoId || '',
                  onChange: function (e) { updateElement(selected.id, { photoId: e.target.value || null }); },
                },
                h('option', { value: '' }, '留空 / 稍后放入'),
                photos.map(function (p) { return h('option', { key: p.id, value: p.id }, p.caption || '旅行照片'); })
                )
              ) : null,
              h('div', { className: 'ms-faint', style: { fontSize: '9px', marginTop: '7px', lineHeight: 1.5 } }, '提示：打开左侧「移动」工具，或按住 Alt 直接拖动场景中的元素。')
            ) : h('div', { className: 'ms-empty', style: { marginTop: '8px', padding: '12px' } }, '点击图层或场景中的物体，可修改它的名字、位置、颜色和材质。')
          )
        );
      }

      function renderLightTab() {
        return h('div', null,
          h(Section, { title: '页面主题', hint: (THEMES.find(function (t) { return t.id === data.theme; }) || THEMES[0]).name },
            h('div', { className: 'ms-segmented' },
              THEMES.map(function (t) {
                return h('button', {
                  key: t.id, type: 'button',
                  className: data.theme === t.id ? 'is-active' : '',
                  onClick: function () { setTheme(t.id); },
                }, t.name);
              })
            )
          ),
          h(Section, { title: '时间', hint: $.hourLabel(trip.hour) },
            h('input', {
              className: 'ms-range', type: 'range', min: 4, max: 23.9, step: 0.1, value: trip.hour,
              style: { '--range-p': ((trip.hour - 4) / 19.9 * 100) + '%' },
              onChange: function (e) { updateTrip({ hour: Number(e.target.value) }); },
            }),
            h('div', { className: 'ms-chip-row' },
              [{ id: 'dawn', label: '清晨', h: 6.6 }, { id: 'noon', label: '正午', h: 12 }, { id: 'golden', label: '黄昏', h: 17.6 }, { id: 'blue', label: '蓝调', h: 19.4 }, { id: 'night', label: '夜晚', h: 21.8 }].map(function (p) {
                return h('button', { key: p.id, type: 'button', className: 'ms-chip' + (Math.abs(trip.hour - p.h) < 0.25 ? ' is-active' : ''), onClick: function () { updateTrip({ hour: p.h }); } }, p.label);
              })
            )
          ),
          h(Section, { title: '天气', hint: weather.name },
            h('div', { className: 'ms-weather-row' },
              WEATHERS.map(function (w) {
                return h('button', {
                  key: w.id, type: 'button',
                  className: 'ms-weather-btn' + (trip.weather === w.id ? ' is-active' : ''),
                  onClick: function () { updateTrip({ weather: w.id }); },
                }, h(WeatherIcon, { id: w.id, size: 16 }), h('span', null, w.name));
              })
            )
          ),
          h(Section, { title: '灯光色温', hint: (trip.temperature || 4300) + 'K' },
            h('input', {
              className: 'ms-range', type: 'range', min: 2200, max: 9000, step: 100, value: trip.temperature || 4300,
              style: { '--range-p': (((trip.temperature || 4300) - 2200) / 6800 * 100) + '%' },
              onChange: function (e) { updateTrip({ temperature: Number(e.target.value) }); },
            }),
            h('div', { className: 'ms-kelvin-preview' },
              h('span', { className: 'ms-kelvin-dot', style: { background: 'rgb(' + Math.round(kelvin.r) + ',' + Math.round(kelvin.g) + ',' + Math.round(kelvin.b) + ')', color: 'rgb(' + Math.round(kelvin.r) + ',' + Math.round(kelvin.g) + ',' + Math.round(kelvin.b) + ')' } }),
              h('div', { className: 'ms-kelvin-copy' },
                h('strong', null, (trip.temperature || 4300) <= 3300 ? '烛火暖白' : (trip.temperature || 4300) <= 5000 ? '日落金白' : (trip.temperature || 4300) <= 6500 ? '自然日光' : '清冷天光'),
                h('span', null, '色温会同时改变建筑受光、窗灯与水面反光')
              )
            ),
            h('div', { className: 'ms-chip-row', style: { marginTop: '6px' } },
              [{ label: '晨雾', id: 'dawn' }, { label: '金色时刻', id: 'golden' }, { label: '蓝调', id: 'blue' }, { label: '午夜', id: 'midnight' }].map(function (p) {
                return h('button', { key: p.id, type: 'button', className: 'ms-chip', onClick: function () { applyLightPreset(p.id); } }, p.label);
              })
            )
          ),
          h(Section, { title: '渲染质量', hint: quality.name + ' · ' + stats.fps + ' FPS' },
            h('div', { className: 'ms-segmented' },
              Object.keys(QUALITY).map(function (id) {
                return h('button', {
                  key: id, type: 'button',
                  className: data.settings.quality === id ? 'is-active' : '',
                  onClick: function () { setSettings({ quality: id }); },
                }, QUALITY[id].name);
              })
            ),
            h('div', { style: { marginTop: '5px' } },
              h(Toggle, { label: '实时软阴影', checked: data.settings.shadows, onChange: function (v) { setSettings({ shadows: v }); } }),
              h(Toggle, { label: '空气透视 / 雾', checked: data.settings.fog !== false, onChange: function (v) { setSettings({ fog: v }); } }),
              h(Toggle, { label: '地面网格', checked: data.settings.grid, onChange: function (v) { setSettings({ grid: v }); } }),
              h(Toggle, { label: '自动环绕', checked: data.settings.autoRotate, onChange: function (v) { setSettings({ autoRotate: v }); } })
            )
          ),
          h(Section, { title: '场景统计' },
            h('div', { className: 'ms-stat-row' },
              h('div', { className: 'ms-stat' }, h('strong', null, String(elements.length)), h('span', null, '元素')),
              h('div', { className: 'ms-stat' }, h('strong', null, String(stats.calls || 0)), h('span', null, '绘制面')),
              h('div', { className: 'ms-stat' }, h('strong', null, stats.fps + ''), h('span', null, 'FPS'))
            ),
            h('div', { className: 'ms-right-foot', style: { marginTop: '9px' } },
              '渲染策略：视锥裁剪 → 深度画家排序 → 分层软阴影 → 窗格实例化。画布 DPR 动态封顶，切换「流畅」可在低配设备上稳定交互。'
            )
          )
        );
      }

      function renderJourneyTab() {
        return h('div', null,
          h(Section, { title: '这一页', hint: $.dateLabel(trip.date) },
            h(Field, { label: '旅行主题' },
              h('input', { className: 'ms-input', value: trip.title, onChange: function (e) { updateTrip({ title: e.target.value }); } })
            ),
            h('div', { className: 'ms-row' },
              h(Field, { label: '日期' },
                h('input', { className: 'ms-input', type: 'date', value: trip.date, onChange: function (e) { updateTrip({ date: e.target.value }); } })
              ),
              h(Field, { label: '心情' },
                h('select', { className: 'ms-select', value: trip.mood || '平静', onChange: function (e) { updateTrip({ mood: e.target.value }); } },
                  MOODS.map(function (m) { return h('option', { key: m, value: m }, m); })
                )
              )
            ),
            h(Field, { label: '城市', em: city.lon.toFixed(2) + '°E · ' + city.lat.toFixed(2) + '°N' },
              h('select', { className: 'ms-select', value: trip.cityId, onChange: function (e) { changeCity(e.target.value); } },
                CITIES.map(function (c) { return h('option', { key: c.id, value: c.id }, c.name + ' · ' + c.province); })
              )
            ),
            h('div', { className: 'ms-faint', style: { fontSize: '10px', lineHeight: 1.6 } }, city.tagline + '。切换城市会为这个时间节点重建场景，但手记和照片会保留。')
          ),
          h(Section, { title: '旅行手记', hint: (trip.notes || '').length + ' 字' },
            h('textarea', {
              className: 'ms-textarea', value: trip.notes || '', style: { minHeight: '150px' },
              placeholder: '把当时的风、声音、气味写下来。它会在右侧档案和导出的 Markdown 里出现。',
              onChange: function (e) { updateTrip({ notes: e.target.value }); },
            }),
            h('div', { className: 'ms-row', style: { marginTop: '7px' } },
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: function () { setTab('photos'); } }, h(Icon, { name: 'camera', size: 11 }), '添加照片'),
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: regenerateScene }, h(Icon, { name: 'refresh', size: 11 }), '重建场景')
            )
          ),
          h(Section, { title: '这一页的坐标' },
            h(ChinaMap, { cityId: trip.cityId, onPick: changeCity, height: 180 })
          ),
          h(Section, { title: '数据与同步' },
            h('div', { className: 'ms-row', style: { flexWrap: 'wrap' } },
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: exportJson }, h(Icon, { name: 'download', size: 11 }), '导出备份'),
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: function () { importRef.current && importRef.current.click(); } }, h(Icon, { name: 'upload', size: 11 }), '载入备份'),
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: exportMarkdown }, h(Icon, { name: 'file', size: 11 }), 'Markdown')
            ),
            h('div', { className: 'ms-faint', style: { fontSize: '9.5px', lineHeight: 1.6, marginTop: '7px' } }, '所有手记、照片和场景参数会自动保存在本机浏览器。导出 JSON 后可以带到另一台电脑继续编辑。'),
            h('button', { type: 'button', className: 'ms-link-btn', style: { color: 'var(--ms-danger)' }, onClick: deleteTrip }, h(Icon, { name: 'trash', size: 11 }), '删除这个时间节点')
          )
        );
      }

      function renderMapTab() {
        const visited = Array.from(new Set(trips.map(function (t) { return t.cityId; })));
        return h('div', null,
          h(Section, { title: '中国旅行足迹', hint: visited.length + ' 座城' },
            h(ChinaMap, { cityId: trip.cityId, onPick: changeCity, height: 280 }),
            h('div', { className: 'ms-faint', style: { fontSize: '9.5px', lineHeight: 1.6, marginTop: '7px' } }, '点击地图上的城市标记，当前时间节点的 3D 场景会迁徙过去。坐标会同步显示在场景与档案中。')
          ),
          h(Section, { title: '已到访的城市', hint: visited.length + ' 座' },
            h('div', { className: 'ms-city-list' },
              visited.map(function (id) {
                const c = CITY_BY_ID[id];
                return h('button', { key: id, type: 'button', className: 'ms-city-pill' + (id === trip.cityId ? ' is-active' : ''), onClick: function () { changeCity(id); } }, c.name);
              })
            )
          ),
          h(Section, { title: '时间轴上的旅程' },
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
              trips.map(function (t) {
                const c = CITY_BY_ID[t.cityId] || CITIES[0];
                return h('button', {
                  key: t.id, type: 'button',
                  className: 'ms-layer' + (t.id === trip.id ? ' is-selected' : ''),
                  onClick: function () { selectTrip(t.id); },
                },
                h('span', { className: 'ms-layer-ico' }, h(Icon, { name: 'location', size: 12 })),
                h('span', { className: 'ms-layer-copy' },
                  h('span', { className: 'ms-layer-name' }, t.title),
                  h('span', { className: 'ms-layer-meta' }, c.name + ' · ' + $.dateLabel(t.date))
                ),
                h(Icon, { name: 'chevronRight', size: 12 })
                );
              })
            )
          )
        );
      }

      function renderPhotosTab() {
        return h('div', null,
          h(Section, { title: '旅行相册', hint: photos.length + ' 张' },
            h(PhotoGrid, {
              photos,
              coverId: trip.coverPhotoId,
              busy: uploadBusy,
              onFiles: handlePhotoFiles,
              onOpen: function (photo) { setLightbox(photo); },
              onCaption: function (id, caption) { updatePhoto(id, { caption }); },
              onCover: function (id) { updateTrip({ coverPhotoId: id }); notify('封面已更新'); },
              onDelete: removePhoto,
              onAddScene: addPhotoToScene,
            })
          ),
          h(Section, { title: '照片如何进入 3D 场景' },
            h('div', { className: 'ms-faint', style: { fontSize: '10px', lineHeight: 1.7 } },
              '每张照片都可以「放入 3D 场景」，它会出现在场景里的记忆相框上。旋转镜头时，相框会像一张立起来的明信片，和建筑、树木一起接受光照。'
            )
          )
        );
      }

      function renderFeedbackTab() {
        return h(FeedbackPanel, {
          feedbacks: data.feedbacks || [],
          onSubmit: submitFeedback,
          onExport: exportFeedback,
        });
      }

      function renderTab() {
        if (tab === 'light') return renderLightTab();
        if (tab === 'journey') return renderJourneyTab();
        if (tab === 'map') return renderMapTab();
        if (tab === 'photos') return renderPhotosTab();
        if (tab === 'feedback') return renderFeedbackTab();
        return renderElementsTab();
      }

      const dayCount = $.daysBetween(trip.date, trip.endDate || trip.date);
      const selectedLabel = selected ? (selected.name || (TYPE_BY_ID[selected.type] || {}).name || '场景元素') : null;

      return h('div', { className: 'ms-app' + (presenting ? ' is-presenting' : ''), 'data-theme': data.theme },
        h('header', { className: 'ms-top' },
          h('button', { type: 'button', className: 'ms-icon-btn ms-left-toggle', onClick: function () { setLeftOpen(function (v) { return !v; }); }, 'aria-label': '打开场景面板' }, h(Icon, { name: 'panel', size: 16 })),
          h('div', { className: 'ms-brand' },
            h('div', { className: 'ms-brand-mark' }, h(LogoMark, { size: 27 })),
            h('div', { className: 'ms-brand-copy' },
              h('span', { className: 'ms-brand-name' }, 'MemoSphere'),
              h('span', { className: 'ms-brand-sub' }, '4D TRAVEL ATELIER')
            )
          ),
          h('div', { className: 'ms-top-context' },
            h(Icon, { name: 'globe', size: 13 }),
            h('span', null, city.name + ' · ' + $.year(trip.date)),
            h('span', { className: 'ms-dot' }),
            h('strong', null, trip.title),
            h('span', { className: 'ms-dot' }),
            h('span', null, '本机自动保存')
          ),
          h('div', { className: 'ms-top-actions' },
            h('div', { className: 'ms-theme-switch', role: 'group', 'aria-label': '界面主题' },
              THEMES.map(function (t) {
                return h('button', {
                  key: t.id, type: 'button',
                  className: 'ms-theme-dot' + (data.theme === t.id ? ' is-active' : ''),
                  'data-theme-id': t.id,
                  title: t.name + ' · ' + t.hint,
                  'aria-label': t.name,
                  'aria-pressed': data.theme === t.id ? 'true' : 'false',
                  onClick: function () { setTheme(t.id); },
                }, h('span'));
              })
            ),
            h('button', { type: 'button', className: 'ms-ghost-btn', onClick: exportJson, title: '导出旅程备份' },
              h(Icon, { name: 'download', size: 13 }), h('span', null, '导出')
            ),
            h('button', {
              type: 'button', className: 'ms-ghost-btn' + (presenting ? ' is-active' : ''), onClick: togglePresenting,
              title: presenting ? '停止自动放映' : '自动放映整条时间轴',
            }, h(Icon, { name: presenting ? 'pause' : 'play', size: 12 }), h('span', null, presenting ? '停止' : '放映')),
            h('button', { type: 'button', className: 'ms-primary-btn', onClick: function () { setAddOpen(true); } },
              h(Icon, { name: 'plus', size: 14 }), h('span', null, '新时间节点')
            ),
            h('button', { type: 'button', className: 'ms-icon-btn', title: '邀请同学体验', onClick: function () { setTab('feedback'); setLeftOpen(true); } }, h(Icon, { name: 'message', size: 15 }))
          )
        ),
        h('div', { className: 'ms-body' },
          h('aside', { className: 'ms-left' + (leftOpen ? ' is-open' : '') },
            h('nav', { className: 'ms-tabs', 'aria-label': 'MemoSphere 面板' },
              LEFT_TABS.map(function (t) {
                return h('button', {
                  key: t.id, type: 'button',
                  className: 'ms-tab' + (tab === t.id ? ' is-active' : ''),
                  onClick: function () { setTab(t.id); },
                }, h(Icon, { name: t.icon, size: 16 }), h('span', null, t.label));
              })
            ),
            h('div', { className: 'ms-left-scroll' },
              renderTab()
            )
          ),
          h('main', { className: 'ms-stage', ref: stageRef },
            h('canvas', { ref: canvasRef, 'aria-label': 'MemoSphere 3D 旅行场景' }),
            h('div', { className: 'ms-stage-shade' }),
            flashKey > 0 ? h('div', { key: flashKey, className: 'ms-scene-flash' }) : null,
            presenting ? h('div', { className: 'ms-presenting-badge' },
              h('span', { className: 'ms-live-dot' }),
              h('span', null, 'JOURNEY REEL'),
              h('em', null, '自动放映中')
            ) : null,
            h('div', { className: 'ms-stage-top' },
              h('div', { className: 'ms-scene-heading' },
                h('div', { className: 'ms-scene-kicker' }, 'MEMOSPHERE · 4D TRAVEL ATLAS'),
                h('h1', { className: 'ms-scene-title' }, trip.title),
                h('div', { className: 'ms-scene-sub' },
                  h('span', null, city.name + ' · ' + city.province),
                  h('span', { className: 'ms-coord' }, city.lon.toFixed(2) + '°E / ' + city.lat.toFixed(2) + '°N'),
                  h('span', { className: 'ms-dot' }),
                  h('span', null, $.dateLabel(trip.date)),
                  h('span', { className: 'ms-dot' }),
                  h('span', null, trip.mood || '平静'),
                  h('span', { className: 'ms-dot' }),
                  h('span', null, '第 ' + (currentIndex + 1) + ' / ' + trips.length + ' 个节点')
                )
              ),
              h('button', { type: 'button', className: 'ms-stage-clock', onClick: function () { setTab('light'); setLeftOpen(true); }, title: '打开光影控制' },
                h('div', { className: 'ms-clock-time' }, $.hourLabel(trip.hour)),
                h('div', { className: 'ms-clock-label' }, 'LOCAL LIGHT'),
                h('div', { className: 'ms-clock-weather' },
                  h(WeatherIcon, { id: trip.weather, size: 14 }),
                  h('span', null, weather.name + ' · ' + (trip.temperature || 4300) + 'K')
                )
              )
            ),
            h('div', { className: 'ms-stage-tools' },
              h('button', { type: 'button', className: 'ms-tool', title: '复位镜头', onClick: function () { if (rendererRef.current) rendererRef.current.resetCamera(); } }, h(Icon, { name: 'refresh', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool', title: '放大', onClick: function () { if (rendererRef.current) rendererRef.current.zoom(-4); } }, h(Icon, { name: 'zoomIn', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool', title: '缩小', onClick: function () { if (rendererRef.current) rendererRef.current.zoom(4); } }, h(Icon, { name: 'zoomOut', size: 15 })),
              h('div', { className: 'ms-tool-divider' }),
              h('button', { type: 'button', className: 'ms-tool' + (moveMode ? ' is-active' : ''), title: '移动元素（也可按住 Alt 拖动）', 'aria-pressed': moveMode ? 'true' : 'false', onClick: function () { setMoveMode(function (v) { return !v; }); } }, h(Icon, { name: 'move', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool' + (data.settings.autoRotate ? ' is-active' : ''), title: '自动环绕', 'aria-pressed': data.settings.autoRotate ? 'true' : 'false', onClick: function () { setSettings({ autoRotate: !data.settings.autoRotate }); } }, h(Icon, { name: 'rotate', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool' + (data.settings.grid ? ' is-active' : ''), title: '地面网格', 'aria-pressed': data.settings.grid ? 'true' : 'false', onClick: function () { setSettings({ grid: !data.settings.grid }); } }, h(Icon, { name: 'grid', size: 15 })),
              h('div', { className: 'ms-tool-divider' }),
              h('button', { type: 'button', className: 'ms-tool', title: '保存场景快照 PNG', onClick: snapshot }, h(Icon, { name: 'screenshot', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool' + (fullscreen ? ' is-active' : ''), title: fullscreen ? '退出全屏' : '全屏', onClick: toggleFullscreen }, h(Icon, { name: 'expand', size: 15 }))
            ),
            h('div', { className: 'ms-stage-bottom' },
              selected ? h('div', { className: 'ms-stage-hud' },
                h(Icon, { name: TYPE_ICONS[selected.type] || 'box', size: 12 }),
                h('b', null, selectedLabel),
                h('span', { className: 'ms-hud-sep' }),
                h('span', null, 'x ' + Number(selected.x).toFixed(1) + ' / z ' + Number(selected.z).toFixed(1)),
                h('button', { type: 'button', className: 'ms-soft-btn', style: { height: '21px', marginLeft: '3px' }, onClick: function () { setTab('elements'); setLeftOpen(true); } }, '编辑')
              ) : h('div', { className: 'ms-stage-tip' },
                h('span', null, '拖动旋转 · 滚轮缩放 · 双击复位 · '),
                h('kbd', null, 'Alt'),
                h('span', null, ' 拖动元素')
              ),
              h('div', { className: 'ms-stage-hud' },
                h('span', null, 'FPS '), h('b', null, String(stats.fps)),
                h('span', { className: 'ms-hud-sep' }),
                h('span', null, '元素 '), h('b', null, String(elements.length)),
                h('span', { className: 'ms-hud-sep' }),
                h('span', null, '面 '), h('b', null, String(stats.calls || 0)),
                h('span', { className: 'ms-hud-sep' }),
                h('span', null, quality.name)
              )
            ),
            h(Timeline, { trips, activeId: trip.id, onSelect: selectTrip, onAdd: function () { setAddOpen(true); }, onDelete: requestDeleteTrip })
          ),
          h(RightPanel, {
            trip,
            city,
            onOpenPhoto: function (photo) { setLightbox(photo); },
            onOpenNotes: function () { setTab('journey'); setLeftOpen(true); },
            onFeedback: function () { setTab('feedback'); setLeftOpen(true); },
          })
        ),
        addOpen ? h(AddTripModal, {
          initialCity: city,
          onClose: function () { setAddOpen(false); },
          onCreate: addTrip,
        }) : null,
        confirmState ? h(ConfirmModal, {
          open: true,
          title: confirmState.title,
          message: confirmState.message,
          confirmText: confirmState.confirmText,
          onCancel: function () { setConfirmState(null); },
          onConfirm: confirmState.onConfirm,
        }) : null,
        lightbox ? h(Lightbox, {
          photo: lightbox,
          onClose: function () { setLightbox(null); },
          onAddScene: addPhotoToScene,
        }) : null,
        h('input', { ref: importRef, type: 'file', accept: '.json,application/json', style: { display: 'none' }, onChange: handleImport }),
        toast ? h('div', { className: 'ms-toast' + (toast.error ? ' is-error' : ''), role: 'status' }, toast.message) : null
      );
    }
