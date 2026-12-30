    function PhotoGrid(props) {
      const inputRef = useRef(null);
      const photos = props.photos || [];
      return h('div', null,
        h('label', { className: 'ms-upload' },
          h(Icon, { name: 'camera', size: 20 }),
          h('span', null, props.busy ? '正在把照片放进旅行档案…' : '选择照片 · 同步到当前时间节点'),
          h('em', { style: { fontStyle: 'normal', fontSize: '9px', color: 'var(--ms-faint)' } }, '支持 JPG / PNG / WebP，自动压缩后保存在本机'),
          h('input', {
            type: 'file', accept: 'image/*', multiple: true,
            onChange: function (e) { props.onFiles(e.target.files); e.target.value = ''; },
          })
        ),
        photos.length ? h('div', { className: 'ms-gallery-grid', style: { marginTop: '10px' } },
          photos.map(function (photo) {
            return h('div', { key: photo.id, className: 'ms-gallery-card' },
              h('div', { className: 'ms-gallery-img', onClick: function () { props.onOpen(photo); } },
                h('img', { src: photo.dataUrl, alt: photo.caption || '旅行照片', loading: 'lazy' }),
                photo.id === props.coverId ? h('span', { className: 'ms-photo-count', style: { left: '5px', right: 'auto' } }, '封面') : null
              ),
              h('div', { className: 'ms-gallery-body' },
                h('input', {
                  className: 'ms-gallery-caption',
                  value: photo.caption || '',
                  placeholder: '写一句照片说明…',
                  onChange: function (e) { props.onCaption(photo.id, e.target.value); },
                  'aria-label': '照片说明',
                }),
                h('div', { className: 'ms-gallery-actions' },
                  h('button', { type: 'button', title: '放入 3D 场景', onClick: function () { props.onAddScene(photo); } }, h(Icon, { name: 'box', size: 11 })),
                  h('button', { type: 'button', title: '设为封面', onClick: function () { props.onCover(photo.id); } }, h(Icon, { name: 'star', size: 11 })),
                  h('button', { type: 'button', className: 'is-danger', title: '删除照片', onClick: function () { props.onDelete(photo.id); } }, h(Icon, { name: 'trash', size: 11 }))
                )
              )
            );
          })
        ) : h('div', { className: 'ms-empty', style: { marginTop: '10px' } }, '还没有照片。把手机里的旅行照片拖进来，它们会出现在这个时间节点和 3D 场景里的记忆相框中。')
      );
    }

    const RATING_LABELS = [
      { key: 'visual', label: '视觉与沉浸感' },
      { key: 'ease', label: '操作是否顺手' },
      { key: 'timeline', label: '时间轴是否直观' },
      { key: 'performance', label: '流畅度与响应' },
      { key: 'emotion', label: '是否唤起旅行记忆' },
    ];

    function FeedbackPanel(props) {
      const [name, setName] = useState('');
      const [role, setRole] = useState('同学');
      const [comment, setComment] = useState('');
      const [ratings, setRatings] = useState({ visual: 4, ease: 4, timeline: 4, performance: 4, emotion: 4 });
      const feedbacks = props.feedbacks || [];
      const avg = feedbacks.length ? (feedbacks.reduce(function (sum, f) { return sum + (f.score || 0); }, 0) / feedbacks.length) : 0;

      function setRating(key, value) {
        setRatings(function (prev) { return Object.assign({}, prev, { [key]: value }); });
      }

      function submit(e) {
        e.preventDefault();
        const score = RATING_LABELS.reduce(function (sum, r) { return sum + (ratings[r.key] || 0); }, 0) / RATING_LABELS.length;
        props.onSubmit({
          id: $.uid('fb'),
          name: name.trim() || '匿名体验者',
          role: role.trim() || '同学',
          ratings: Object.assign({}, ratings),
          score: Math.round(score * 10) / 10,
          comment: comment.trim(),
          createdAt: new Date().toISOString(),
        });
        setComment('');
      }

      return h('div', null,
        h('div', { className: 'ms-feedback-hero' },
          h('h4', null, '邀请一位同学，一起走进你的时间轴'),
          h('p', null, '请同学独立完成：① 点一个时间节点；② 旋转并缩放 3D 场景；③ 添加/移动一个元素；④ 在地图上换一座城；⑤ 写一句反馈。整个过程约 4 分钟。'),
          h('div', { className: 'ms-stat-row', style: { marginTop: '10px' } },
            h('div', { className: 'ms-stat' }, h('strong', null, String(feedbacks.length)), h('span', null, '份反馈')),
            h('div', { className: 'ms-stat' }, h('strong', null, avg ? avg.toFixed(1) : '—'), h('span', null, '平均分')),
            h('div', { className: 'ms-stat' }, h('strong', null, 'v1.0'), h('span', null, '可测试版本'))
          )
        ),
        h('div', { className: 'ms-section-title', style: { marginBottom: '5px' } }, '体验打分'),
        h('form', { onSubmit: submit },
          RATING_LABELS.map(function (r) {
            return h('div', { className: 'ms-rating', key: r.key },
              h('span', { className: 'ms-rating-label' }, r.label),
              h('div', { className: 'ms-rating-scale', role: 'group', 'aria-label': r.label },
                [1, 2, 3, 4, 5].map(function (n) {
                  return h('button', {
                    key: n, type: 'button',
                    className: ratings[r.key] === n ? 'is-active' : '',
                    onClick: function () { setRating(r.key, n); },
                    'aria-label': r.label + ' ' + n + ' 分',
                    'aria-pressed': ratings[r.key] === n ? 'true' : 'false',
                  }, String(n));
                })
              )
            );
          }),
          h('div', { className: 'ms-row', style: { marginTop: '6px' } },
            h('input', { className: 'ms-input', value: name, onChange: function (e) { setName(e.target.value); }, placeholder: '同学的名字（可匿名）' }),
            h('input', { className: 'ms-input', value: role, onChange: function (e) { setRole(e.target.value); }, placeholder: '身份' })
          ),
          h('textarea', {
            className: 'ms-textarea', value: comment,
            onChange: function (e) { setComment(e.target.value); },
            placeholder: '哪一刻让你惊喜？哪里卡住了？如果只能改一件事，你会改什么？',
            style: { marginTop: '7px' },
          }),
          h('button', { type: 'submit', className: 'ms-primary-btn', style: { width: '100%', marginTop: '8px' } }, '收下这份反馈'),
          h('button', { type: 'button', className: 'ms-link-btn', onClick: props.onExport, style: { marginLeft: '2px' } }, '导出全部反馈 →')
        ),
        feedbacks.length ? h('div', { style: { marginTop: '16px' } },
          h('div', { className: 'ms-section-title', style: { marginBottom: '7px' } }, '反馈记录'),
          h('div', { className: 'ms-feedback-list' },
            feedbacks.map(function (f) {
              return h('div', { className: 'ms-feedback-item', key: f.id },
                h('div', { className: 'ms-feedback-item-head' },
                  h('strong', null, f.name + ' · ' + f.role),
                  h('span', { className: 'ms-feedback-score' }, '★ ' + (f.score || 0).toFixed(1))
                ),
                f.comment ? h('p', null, f.comment) : h('p', { className: 'ms-faint' }, '只留下了分数。'),
                h('div', { className: 'ms-faint', style: { fontSize: '8.5px', marginTop: '3px' } }, $.dateLabel(f.createdAt ? f.createdAt.slice(0, 10) : ''))
              );
            })
          )
        ) : null,
        h('div', { className: 'ms-right-foot', style: { marginTop: '16px' } },
          h('strong', { style: { color: 'var(--ms-muted)' } }, '迭代记录'),
          h('div', null, 'v1.0 · 时间轴 / 3D 场景 / 地图迁移 / 照片入景 / 体验反馈'),
          h('div', null, '下一步候选：多人共同编辑、真实 GPS 轨迹、导出 360° 明信片。')
        )
      );
    }

    function RightPanel(props) {
      const trip = props.trip;
      const city = props.city;
      const photos = trip.photos || [];
      const cover = photos.find(function (p) { return p.id === trip.coverPhotoId; }) || photos[0];
      const days = $.daysBetween(trip.date, trip.endDate || trip.date);
      return h('aside', { className: 'ms-right' },
        h('div', { className: 'ms-cover' },
          cover ? h('img', { src: cover.dataUrl, alt: cover.caption || trip.title }) : null,
          h('div', { className: 'ms-cover-badge' }, city.en),
          h('div', { className: 'ms-cover-copy' },
            h('small', null, 'MEMORY OF ' + $.year(trip.date)),
            h('strong', null, trip.title)
          )
        ),
        h('div', { className: 'ms-right-title' }, h('span', null, '旅行档案'), h('span', { className: 'ms-nowrap' }, $.dateLabel(trip.date))),
        h('div', { className: 'ms-meta-grid' },
          h('div', { className: 'ms-meta-card' }, h('small', null, '地点'), h('strong', null, city.name + ' · ' + city.province)),
          h('div', { className: 'ms-meta-card' }, h('small', null, '心情'), h('strong', null, trip.mood || '平静')),
          h('div', { className: 'ms-meta-card' }, h('small', null, '在路上的天数'), h('strong', null, days + ' 天')),
          h('div', { className: 'ms-meta-card' }, h('small', null, '场景元素'), h('strong', null, String((trip.elements || []).length) + ' 件'))
        ),
        h('div', { className: 'ms-right-title' }, h('span', null, '旅行手记')),
        h('div', { className: 'ms-note-preview' }, trip.notes || '这一页还空着。把当时的风、声音、气味写下来吧。'),
        h('button', { type: 'button', className: 'ms-link-btn', onClick: props.onOpenNotes }, '打开手记 · 继续写 →'),
        h('div', { className: 'ms-right-title' }, h('span', null, '同行记忆'), h('span', null, photos.length + ' 张')),
        photos.length ? h('div', { className: 'ms-photo-strip' },
          photos.slice(0, 6).map(function (photo) {
            return h('button', { key: photo.id, type: 'button', className: 'ms-photo-thumb', onClick: function () { props.onOpenPhoto(photo); }, title: photo.caption || '旅行照片' },
              h('img', { src: photo.dataUrl, alt: photo.caption || '旅行照片', loading: 'lazy' })
            );
          })
        ) : h('div', { className: 'ms-empty', style: { padding: '14px 10px' } }, '上传第一张照片，让它出现在场景里的记忆相框中。'),
        h('div', { className: 'ms-right-title' }, h('span', null, '这一页的气味')),
        h('blockquote', { className: 'ms-quote' }, city.tagline),
        h('div', { className: 'ms-right-foot' },
          h('div', null, '自动保存在本机浏览器 · v' + APP_VERSION),
          h('div', null, '3D 引擎：自研透视渲染 / 软阴影 / 水面前向着色'),
          h('button', { type: 'button', className: 'ms-soft-btn', style: { marginTop: '7px' }, onClick: props.onFeedback },
            h(Icon, { name: 'message', size: 11 }), '邀请同学体验'
          )
        )
      );
    }
