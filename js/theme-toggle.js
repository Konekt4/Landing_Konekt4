(function () {
    const root = document.documentElement;
    const toggle = document.querySelector('.theme-toggle');
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    if (!toggle) {
        return;
    }

    function hasSavedTheme() {
        try {
            return Boolean(localStorage.getItem('konekt-theme'));
        } catch (error) {
            return false;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem('konekt-theme', theme);
        } catch (error) {
            return;
        }
    }

    function renderToggle() {
        const isDark = root.dataset.theme === 'dark';
        const nextLabel = isDark ? 'Cambiar a modo día' : 'Cambiar a modo noche';
        toggle.setAttribute('aria-label', nextLabel);
        toggle.setAttribute('title', nextLabel);
        toggle.querySelector('.theme-toggle-icon').textContent = isDark ? '☀' : '☾';
        toggle.querySelector('.theme-toggle-label').textContent = isDark ? 'Modo día' : 'Modo noche';
    }

    toggle.addEventListener('click', function () {
        const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = nextTheme;
        saveTheme(nextTheme);
        renderToggle();
    });

    mediaQuery.addEventListener('change', function (event) {
        if (!hasSavedTheme()) {
            root.dataset.theme = event.matches ? 'dark' : 'light';
            renderToggle();
        }
    });

    renderToggle();
}());
