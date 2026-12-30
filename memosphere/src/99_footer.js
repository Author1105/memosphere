    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(function () {
          const style = document.createElement('style');
          style.dataset.dshMemosphere = '1';
          style.textContent = CSS;
          document.head.appendChild(style);
          return function () { style.remove(); };
        });

        ctx.slots.inject('sidebar.panellist', function () {
          return ctx.slots.register({
            name: 'sidebar.panellist',
            id: 'memosphere',
            order: 40,
            label: 'MemoSphere',
          }, MemoSphereIcon);
        });

        ctx.slots.inject('main', function () {
          return ctx.slots.register({
            name: 'main',
            key: 'memosphere',
          }, MemoSphereApp);
        });
      },
    };
  },
});
