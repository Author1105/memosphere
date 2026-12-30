    const TYPE_ICONS = {
      glassTower: 'building', tower: 'tower', house: 'home', shop: 'shop', pagoda: 'pagoda',
      temple: 'temple', courtyard: 'home', dome: 'dome', lighthouse: 'lighthouse',
      wall: 'wall', bridge: 'bridge', stiltHouse: 'home', yurt: 'yurt', station: 'building',
      dogSled: 'paw', mailbox: 'mail',
      tree: 'tree', pine: 'pine', willow: 'willow', palm: 'palm', bamboo: 'bamboo',
      flower: 'flower', rock: 'rock', person: 'user', child: 'user', panda: 'paw',
      cat: 'paw', dog: 'paw', bird: 'bird', boat: 'boat', car: 'car', bus: 'bus',
      bike: 'bike', lamp: 'lamp', bench: 'bench', stall: 'shop', lantern: 'lantern',
      flag: 'flag', sign: 'sign', fountain: 'fountain', photoFrame: 'photo',
    };

    function Section(props) {
      return h('div', { className: 'ms-section' },
        h('div', { className: 'ms-section-head' },
          h('div', { className: 'ms-section-title' }, props.title),
          props.hint ? h('div', { className: 'ms-section-hint' }, props.hint) : null
        ),
        props.children
      );
    }

    function Field(props) {
      return h('div', { className: 'ms-field' + (props.className ? ' ' + props.className : '') },
        props.label ? h('label', null,
          h('span', null, props.label),
          props.em ? h('em', null, props.em) : null
        ) : null,
        props.children
      );
    }

    function Toggle(props) {
      return h('div', { className: 'ms-toggle-row' },
        h('span', null, props.label),
        h('button', {
          type: 'button',
          className: 'ms-switch',
          role: 'switch',
          'aria-checked': props.checked ? 'true' : 'false',
          'aria-label': props.label,
          onClick: function () { props.onChange(!props.checked); },
        })
      );
    }

    function WeatherIcon(props) {
      const map = { clear: 'sun', cloudy: 'cloud', rain: 'rain', snow: 'snow', mist: 'fog' };
      return h(Icon, { name: map[props.id] || 'sun', size: props.size || 13 });
    }

    function Modal(props) {
      useEffect(function () {
        function onKey(e) { if (e.key === 'Escape' && props.onClose) props.onClose(); }
        document.addEventListener('keydown', onKey);
        return function () { document.removeEventListener('keydown', onKey); };
      }, [props.onClose]);
      return h('div', {
        className: 'ms-modal-backdrop',
        role: 'presentation',
        onMouseDown: function (e) { if (e.target === e.currentTarget && props.onClose) props.onClose(); },
      },
      h('div', {
        className: 'ms-modal' + (props.wide ? ' ms-modal-wide' : '') + (props.photo ? ' ms-modal-photo' : ''),
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': props.title || 'MemoSphere',
      },
      props.head !== false ? h('div', { className: 'ms-modal-head' },
        h('div', { style: { minWidth: 0 } },
          props.kicker ? h('div', { className: 'ms-modal-kicker' }, props.kicker) : null,
          h('h3', { className: 'ms-modal-title' }, props.title),
          props.sub ? h('p', { className: 'ms-modal-sub' }, props.sub) : null
        ),
        props.onClose ? h('button', { type: 'button', className: 'ms-modal-close', onClick: props.onClose, 'aria-label': '关闭' }, h(Icon, { name: 'close', size: 16 })) : null
      ) : null,
      props.children
      ));
    }

    function ConfirmModal(props) {
      if (!props.open) return null;
      return h(Modal, {
        title: props.title || '确认操作',
        kicker: 'MEMOSPHERE · CONFIRM',
        sub: props.message,
        onClose: props.onCancel,
      },
      h('div', { className: 'ms-form-actions' },
        h('button', { type: 'button', className: 'ms-ghost-btn', onClick: props.onCancel }, '先不了'),
        h('button', { type: 'button', className: 'ms-primary-btn', style: { background: 'var(--ms-danger)' }, onClick: props.onConfirm }, props.confirmText || '确认')
      ));
    }

    function Lightbox(props) {
      if (!props.photo) return null;
      return h(Modal, {
        title: props.photo.caption || '旅行照片',
        kicker: 'MEMOSPHERE · MEMORY',
        onClose: props.onClose,
        photo: true,
        head: true,
      },
      h('img', { className: 'ms-lightbox-img', src: props.photo.dataUrl, alt: props.photo.caption || '旅行照片' }),
      h('div', { className: 'ms-lightbox-caption' },
        h('span', null, props.photo.caption || '未命名记忆'),
        h('button', { type: 'button', onClick: function () { props.onAddScene && props.onAddScene(props.photo); } }, '放入 3D 场景 →')
      ));
    }

    function AddTripModal(props) {
      const initial = props.initialCity || CITIES[0];
      const [title, setTitle] = useState('');
      const [cityId, setCityId] = useState(initial.id);
      const [date, setDate] = useState($.today());
      const [hour, setHour] = useState(initial.bestHour);
      const [weather, setWeather] = useState(initial.bestWeather);
      const [mood, setMood] = useState('平静');
      const [notes, setNotes] = useState('');
      const city = CITY_BY_ID[cityId] || CITIES[0];

      function chooseCity(id) {
        const c = CITY_BY_ID[id];
        setCityId(id);
        setHour(c.bestHour);
        setWeather(c.bestWeather);
        if (!title.trim()) setTitle(c.name + ' · ' + c.tagline.split('，')[0]);
      }

      function submit(e) {
        e.preventDefault();
        props.onCreate({
          cityId,
          date,
          title: title.trim() || (city.name + '的旅行'),
          hour,
          weather,
          mood,
          notes,
        });
      }

      return h(Modal, {
        title: '新增一个时间节点',
        kicker: 'A NEW PIN ON THE TIMELINE',
        sub: '选一座城、一个日子和一种光，MemoSphere 会为它生成一座可以走进去的 3D 场景。',
        onClose: props.onClose,
        wide: true,
      },
      h('form', { onSubmit: submit },
        h('div', { className: 'ms-form-grid' },
          h('div', { className: 'ms-full' },
            h(Field, { label: '旅行主题', em: '之后可以修改' },
              h('input', { className: 'ms-input', value: title, onChange: function (e) { setTitle(e.target.value); }, placeholder: '例如：苍山洱海，风把云吹成一条线', autoFocus: true })
            )
          ),
          h('div', { className: 'ms-field' },
            h('label', null, h('span', null, '日期')),
            h('input', { className: 'ms-input', type: 'date', value: date, onChange: function (e) { setDate(e.target.value); } })
          ),
          h('div', { className: 'ms-field' },
            h('label', null, h('span', null, '心情')),
            h('select', { className: 'ms-select', value: mood, onChange: function (e) { setMood(e.target.value); } },
              MOODS.map(function (m) { return h('option', { key: m, value: m }, m); })
            )
          ),
          h('div', { className: 'ms-field ms-full' },
            h('label', null, h('span', null, '地点 · 点击地图标记'), h('em', null, city.en + ' · ' + city.lon.toFixed(2) + '°E ' + city.lat.toFixed(2) + '°N')),
            h(ChinaMap, { cityId, onPick: chooseCity, compact: true, height: 190 })
          ),
          h('div', { className: 'ms-field ms-full' },
            h('label', null, h('span', null, '城市')),
            h('div', { className: 'ms-city-choice-grid' },
              CITIES.map(function (c) {
                return h('button', {
                  key: c.id, type: 'button',
                  className: 'ms-city-choice' + (c.id === cityId ? ' is-active' : ''),
                  onClick: function () { chooseCity(c.id); },
                }, h('strong', null, c.name), h('span', null, c.province));
              })
            )
          ),
          h('div', { className: 'ms-field' },
            h('label', null, h('span', null, '时刻'), h('em', null, $.hourLabel(hour))),
            h('input', {
              className: 'ms-range', type: 'range', min: 4, max: 23, step: 0.1, value: hour,
              style: { '--range-p': ((hour - 4) / 19 * 100) + '%' },
              onChange: function (e) { setHour(Number(e.target.value)); },
            })
          ),
          h('div', { className: 'ms-field' },
            h('label', null, h('span', null, '天气')),
            h('div', { className: 'ms-weather-row' },
              WEATHERS.map(function (w) {
                return h('button', {
                  key: w.id, type: 'button',
                  className: 'ms-weather-btn' + (w.id === weather ? ' is-active' : ''),
                  onClick: function () { setWeather(w.id); },
                }, h(WeatherIcon, { id: w.id }), h('span', null, w.name));
              })
            )
          ),
          h('div', { className: 'ms-field ms-full' },
            h('label', null, h('span', null, '第一段旅行手记'), h('em', null, '可留空')),
            h('textarea', { className: 'ms-textarea', value: notes, onChange: function (e) { setNotes(e.target.value); }, placeholder: '记下当时的风、声音、气味，或一句想对自己说的话……' })
          )
        ),
        h('div', { className: 'ms-form-actions' },
          h('button', { type: 'button', className: 'ms-ghost-btn', onClick: props.onClose }, '取消'),
          h('button', { type: 'submit', className: 'ms-primary-btn' }, '把它钉上时间轴')
        )
      ));
    }

    function ChinaMap(props) {
      const cityId = props.cityId;
      const height = props.height || 250;
      const mapW = 620;
      const mapH = 380;
      const project = function (c) {
        return { x: (c.lon - 72) * 9.2, y: (54 - c.lat) * 10.0 };
      };
      const active = CITY_BY_ID[cityId];
      const ap = active ? project(active) : null;
      return h('div', { className: 'ms-map-wrap' },
        h('svg', { className: 'ms-map-svg', viewBox: '0 0 ' + mapW + ' ' + mapH, style: { maxHeight: height + 'px' }, role: 'img', 'aria-label': '中国旅行足迹地图' },
          h('path', { className: 'ms-map-outline', d: CHINA_PATH }),
          h('path', { className: 'ms-map-river', d: 'M70 164 C150 150 205 196 270 188 C340 180 405 208 470 224' }),
          h('path', { className: 'ms-map-river', d: 'M118 122 C180 110 235 118 292 148 C340 174 382 160 432 158' }),
          CITIES.map(function (c) {
            const p = project(c);
            const isActive = c.id === cityId;
            return h('g', {
              key: c.id,
              className: 'ms-map-dot' + (isActive ? ' is-active' : ''),
              onClick: function () { props.onPick && props.onPick(c.id); },
              role: 'button',
              tabIndex: 0,
              'aria-label': '把当前节点标记到' + c.name,
              onKeyDown: function (e) { if (e.key === 'Enter' && props.onPick) props.onPick(c.id); },
            },
            h('title', null, c.name + ' · ' + c.province + ' · ' + c.tagline),
            isActive ? h('circle', { cx: p.x, cy: p.y, r: 14, fill: 'rgba(243,212,154,.22)', stroke: 'none' }) : null,
            h('circle', { cx: p.x, cy: p.y, r: isActive ? 7.2 : 4.8 }),
            isActive ? h('path', { className: 'ms-map-pin', d: 'M' + p.x + ' ' + (p.y - 14) + ' l7 11 l-7 6 l-7 -6 z' }) : null,
            isActive ? h('text', {
              x: p.x + (p.x > 420 ? -9 : 9),
              y: p.y + 4,
              textAnchor: p.x > 420 ? 'end' : 'start',
            }, c.name) : null
            );
          })
        ),
        h('div', { className: 'ms-map-coord' },
          h('span', null, '当前标记'),
          active ? h('strong', null, active.name + ' · ' + active.lon.toFixed(2) + '°E / ' + active.lat.toFixed(2) + '°N') : null
        )
      );
    }

    function Timeline(props) {
      const trackRef = useRef(null);
      const nodeRefs = useRef({});
      useEffect(function () {
        const node = nodeRefs.current[props.activeId];
        if (node && node.scrollIntoView) {
          try { node.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } catch (err) { /* older browsers */ }
        }
      }, [props.activeId]);
      return h('div', { className: 'ms-timeline' },
        h('div', { className: 'ms-timeline-shell' },
          h('div', { className: 'ms-timeline-head' },
            h('div', { className: 'ms-timeline-title' },
              h(Icon, { name: 'timeline', size: 13 }),
              h('span', null, '旅行时间轴'),
              h('em', null, props.trips.length + ' 个时间节点 · 点击回到那一天，悬停可删除')
            ),
            h('button', { type: 'button', className: 'ms-timeline-add', onClick: props.onAdd },
              h(Icon, { name: 'plus', size: 11 }), h('span', null, '新节点')
            )
          ),
          h('div', { className: 'ms-timeline-track', ref: trackRef },
            props.trips.map(function (trip) {
              const city = CITY_BY_ID[trip.cityId] || CITIES[0];
              return h('div', {
                key: trip.id,
                className: 'ms-node-wrap',
                ref: function (node) { if (node) nodeRefs.current[trip.id] = node; },
              },
              h('button', {
                type: 'button',
                className: 'ms-node' + (trip.id === props.activeId ? ' is-active' : ''),
                onClick: function () { props.onSelect(trip.id); },
                'aria-current': trip.id === props.activeId ? 'true' : undefined,
                title: city.name + ' · ' + trip.title,
              },
              h('span', { className: 'ms-node-dot' }),
              h('span', { className: 'ms-node-date' },
                h('span', null, $.dateLabel(trip.date)),
                h(WeatherIcon, { id: trip.weather, size: 9 })
              ),
              h('span', { className: 'ms-node-title' }, trip.title),
              h('span', { className: 'ms-node-meta' },
                h(Icon, { name: 'location', size: 8 }),
                h('span', null, city.name),
                trip.photos && trip.photos.length ? h('span', null, '· ' + trip.photos.length + ' 张') : null
              )
              ),
              h('button', {
                type: 'button',
                className: 'ms-node-delete',
                title: '删除这个时间节点',
                'aria-label': '删除时间节点 ' + trip.title,
                onClick: function (e) { e.stopPropagation(); if (props.onDelete) props.onDelete(trip.id); },
              }, h(Icon, { name: 'close', size: 9 }))
              );
            })
          )
        )
      );
    }
