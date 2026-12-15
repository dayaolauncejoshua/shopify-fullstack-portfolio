export function initTheme() {
  const root = document.documentElement;
  const button = document.querySelector<HTMLButtonElement>('.theme-toggle');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const events = new AbortController();
  const { signal } = events;
  const valid = (value: string | null): value is 'light' | 'dark' => value === 'light' || value === 'dark';
  let choice: 'light' | 'dark' | null = null;
  try { const saved = localStorage.getItem('launce-theme'); if (valid(saved)) choice = saved; } catch { /* Storage may be unavailable in private/embedded contexts. */ }
  function apply() {
    const theme = choice ?? (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(meta => { meta.content = theme === 'dark' ? '#101114' : '#f0f1fa'; });
    if (button) {
      button.hidden = false;
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }
  button?.addEventListener('click', () => {
    choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('launce-theme', choice); } catch { /* The current page still switches without persistence. */ }
    apply();
  }, { signal });
  system.addEventListener('change', () => { if (!choice) apply(); }, { signal });
  window.addEventListener('storage', event => {
    if (event.key !== 'launce-theme' && event.key !== null) return;
    choice = valid(event.newValue) ? event.newValue : null;
    apply();
  }, { signal });
  apply();
  return () => events.abort();
}
