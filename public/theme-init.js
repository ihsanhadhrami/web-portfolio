// Applies the saved (or OS-preferred) theme before the first paint, so
// light-mode visitors do not see a dark flash while React boots. It is an
// external file rather than an inline <script> because the CSP in
// public/_headers allows script-src 'self' only. Keep the storage key and
// the dark-first rule in step with src/components/layout/theme-provider.tsx.
(function () {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var theme =
      stored === 'light' || stored === 'dark'
        ? stored
        : matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark';
    var root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    root.style.colorScheme = theme;
  } catch (e) {
    // Storage blocked: keep the dark default from the markup.
  }
})();
