document.addEventListener('DOMContentLoaded', () => {
    // --- Authentication Check ---
    const token = localStorage.getItem('token');
    if (!token) {
        // In a real app, uncomment this to enforce auth
        // window.location.href = 'index.html';
        console.warn('No auth token found. Proceeding in demo mode.');
    }

    // --- Sidebar Logic ---
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarClose = document.getElementById('sidebarClose');
    const mainContent = document.querySelector('.main-content');

    function toggleSidebar() {
        if (window.innerWidth < 768) {
            sidebar.classList.toggle('open');
        } else {
            sidebar.classList.toggle('collapsed');
        }
    }

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }

    if (sidebarClose) {
        sidebarClose.addEventListener('click', () => {
            sidebar.classList.remove('open');
        });
    }

    // Close sidebar on mobile when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth < 768 && 
            sidebar.classList.contains('open') && 
            !sidebar.contains(e.target) && 
            !sidebarToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });

    // --- Theme Toggle ---
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const themeIcon = themeToggle?.querySelector('i');
    const themeText = themeToggle?.querySelector('span');

    // Check saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        enableLightMode();
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('light-mode')) {
                disableLightMode();
            } else {
                enableLightMode();
            }
        });
    }

    function enableLightMode() {
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
        if (themeIcon) {
            themeIcon.classList.replace('bi-moon-stars', 'bi-sun');
        }
        if (themeText) themeText.textContent = 'Light';
    }

    function disableLightMode() {
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
        if (themeIcon) {
            themeIcon.classList.replace('bi-sun', 'bi-moon-stars');
        }
        if (themeText) themeText.textContent = 'Dark';
    }

    // --- Tab Switching (Visual Only) ---
    const tabs = document.querySelectorAll('.editor-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            // In a real app, this would switch the content in .code-area
        });
    });

    // --- Logout ---
    const logoutBtns = [document.getElementById('logoutBtn'), document.getElementById('logoutBtn2')];
    logoutBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('token');
                window.location.href = 'index.html';
            });
        }
    });
    // --- Navigation Logic ---
    const navLinks = document.querySelectorAll('a[title="Profile"], a[title="Files"], a[title="Git"], a[title="Settings"], a[href="#"][class*="dropdown-item"]');
    const editorContainer = document.querySelector('.editor-container');
    const profileView = document.getElementById('profile-view');
    const directoryView = document.getElementById('directory-view');
    const gitView = document.getElementById('git-view');
    const settingsView = document.getElementById('settings-view');
    const backToEditorBtns = document.querySelectorAll('.backToEditorBtn');

    // Profile Elements
    const profileUsername = document.getElementById('profile-username');
    const profileEmail = document.getElementById('profile-email');
    const profileId = document.getElementById('profile-id');
    const profileAvatar = document.getElementById('profile-avatar');

    function hideAllViews() {
        editorContainer.classList.add('d-none');
        if (profileView) profileView.classList.add('d-none');
        if (directoryView) directoryView.classList.add('d-none');
        if (gitView) gitView.classList.add('d-none');
        if (settingsView) settingsView.classList.add('d-none');
    }

    function showProfile() {
        hideAllViews();
        if (profileView) {
            profileView.classList.remove('d-none');
            // Populate Data
            const userStr = localStorage.getItem('user');
            if (userStr) {
                const user = JSON.parse(userStr);
                if (profileUsername) profileUsername.textContent = user.username;
                if (profileEmail) profileEmail.textContent = user.email;
                if (profileId) profileId.textContent = user.id;
                if (profileAvatar) profileAvatar.textContent = user.username.charAt(0).toUpperCase();
            }
        }
    }

    function showDirectory() {
        hideAllViews();
        if (directoryView) directoryView.classList.remove('d-none');
    }

    function showGit() {
        hideAllViews();
        if (gitView) gitView.classList.remove('d-none');
    }

    function showSettings() {
        hideAllViews();
        if (settingsView) settingsView.classList.remove('d-none');
    }

    function showEditor() {
        hideAllViews();
        editorContainer.classList.remove('d-none');
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const text = link.textContent.trim();
            const title = link.getAttribute('title');

            if (text === 'Profile' || title === 'Profile') {
                e.preventDefault();
                showProfile();
            } else if (text === 'Directory' || title === 'Files') {
                e.preventDefault();
                showDirectory();
            } else if (text === 'Git' || title === 'Git') {
                e.preventDefault();
                showGit();
            } else if (text === 'Settings' || title === 'Settings') {
                e.preventDefault();
                showSettings();
            } else if (text === 'Editor' || title === 'Editor') {
                e.preventDefault();
                showEditor();
            }

            if (window.innerWidth < 768) sidebar.classList.remove('open');
        });
    });

    backToEditorBtns.forEach(btn => {
        btn.addEventListener('click', showEditor);
    });
});
