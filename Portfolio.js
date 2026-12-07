document.addEventListener('DOMContentLoaded', () => {
    const checkbox = document.getElementById('checkbox');
    if (!checkbox) return;

    // استرجاع الثيم المحفوظ
    try {
        if (localStorage.getItem('theme') === 'light') {
            document.body.setAttribute('data-theme', 'light');
            checkbox.checked = true;
        }
    } catch (e) {}

    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            document.body.setAttribute('data-theme', 'light');
            try { localStorage.setItem('theme', 'light'); } catch (e) {}
        } else {
            document.body.removeAttribute('data-theme');
            try { localStorage.setItem('theme', 'dark'); } catch (e) {}
        }
    });
});
