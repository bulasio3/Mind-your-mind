const path = window.location.pathname.replace(/\/+$/, '') || '/'

if (path === '/admin') {
  void import('./admin/main')
} else {
  void import('./main')
}
