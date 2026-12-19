// Runs in the document head so the saved theme is applied before the page paints.
try { const theme = localStorage.getItem('techstore.theme.v1'); if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme; } catch {}
