const path = window.location.pathname.replace(/\/+$/, '') || '/'

async function start() {
  if (path === '/admin') {
    // Load the admin design-system styles before mounting its React application.
    await import('@astryxdesign/core/reset.css')
    await import('@astryxdesign/core/astryx.css')
    await import('@astryxdesign/theme-matcha/theme.css')
    await import('@astryxdesign/theme-matcha/fonts.css')
    await import('./admin/admin-theme.css')
    await import('./admin/main')
    return
  }

  await import('./main')
}

void start()
