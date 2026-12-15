window.__ModuleLoader__.load({
  id: '@local/dsh-ios-blur-fix',
  factory(require) {
    const React = require('react')
    const standalone = typeof navigator !== 'undefined' && navigator.standalone === true

    function IosBlurFixSurface() {
      if (!standalone) return null
      return React.createElement('div', {
        'aria-hidden': true,
        style: {
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 11,
          zIndex: 2147483647,
          pointerEvents: 'none',
          backgroundColor: 'var(--dsw-alias-bg-base, #fff)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
        },
      })
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'ios-blur-fix',
          order: 100,
        }, IosBlurFixSurface))
      },
    }
  },
})
