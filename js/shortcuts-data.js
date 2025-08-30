// Shortcut Zen - Advanced Shortcuts Data Module
// This file contains lesser-known but highly useful keyboard shortcuts

const SHORTCUTS_DATA = [
    // Windows Advanced Text Editing
    {
        id: 'ctrl-backspace',
        key1: 'Ctrl',
        key2: 'Backspace',
        key3: '',
        platform: 'Windows',
        description: 'Delete entire word to the left of cursor',
        example: 'Type "Hello wonderful world" and place cursor after "wonderful". Press Ctrl+Backspace to delete "wonderful".',
        testText: 'The quick brown fox jumps over the lazy dog'
    },
    {
        id: 'ctrl-delete',
        key1: 'Ctrl',
        key2: 'Delete',
        key3: '',
        platform: 'Windows',
        description: 'Delete entire word to the right of cursor',
        example: 'Type "Hello wonderful world" and place cursor before "wonderful". Press Ctrl+Delete to delete "wonderful".',
        testText: 'The quick brown fox jumps over the lazy dog'
    },
    {
        id: 'ctrl-left',
        key1: 'Ctrl',
        key2: '←',
        key3: '',
        platform: 'Windows',
        description: 'Move cursor to beginning of previous word',
        example: 'Type some text and press Ctrl+← to jump between words quickly.',
        testText: 'Navigate between these words using Ctrl+Arrow keys'
    },
    {
        id: 'ctrl-right',
        key1: 'Ctrl',
        key2: '→',
        key3: '',
        platform: 'Windows',
        description: 'Move cursor to beginning of next word',
        example: 'Type some text and press Ctrl+→ to jump between words quickly.',
        testText: 'Navigate between these words using Ctrl+Arrow keys'
    },
    {
        id: 'ctrl-shift-left',
        key1: 'Ctrl',
        key2: 'Shift',
        key3: '←',
        platform: 'Windows',
        description: 'Select word to the left',
        example: 'Place cursor in middle of text and press Ctrl+Shift+← to select words.',
        testText: 'Select words in this sentence using Ctrl+Shift+Arrow'
    },
    {
        id: 'ctrl-shift-right',
        key1: 'Ctrl',
        key2: 'Shift',
        key3: '→',
        platform: 'Windows',
        description: 'Select word to the right',
        example: 'Place cursor in middle of text and press Ctrl+Shift+→ to select words.',
        testText: 'Select words in this sentence using Ctrl+Shift+Arrow'
    },
    {
        id: 'home',
        key1: 'Home',
        key2: '',
        key3: '',
        platform: 'Windows',
        description: 'Move cursor to beginning of line',
        example: 'Place cursor anywhere in this text and press Home to jump to start.',
        testText: 'This is a long line of text to test the Home key functionality'
    },
    {
        id: 'end',
        key1: 'End',
        key2: '',
        key3: '',
        platform: 'Windows',
        description: 'Move cursor to end of line',
        example: 'Place cursor anywhere in this text and press End to jump to end.',
        testText: 'This is a long line of text to test the End key functionality'
    },
    {
        id: 'ctrl-home',
        key1: 'Ctrl',
        key2: 'Home',
        key3: '',
        platform: 'Windows',
        description: 'Move cursor to beginning of document',
        example: 'In a multi-line document, press Ctrl+Home to jump to the very beginning.',
        testText: 'Line 1: Start here\nLine 2: Middle content\nLine 3: End here - try Ctrl+Home from anywhere'
    },
    {
        id: 'ctrl-end',
        key1: 'Ctrl',
        key2: 'End',
        key3: '',
        platform: 'Windows',
        description: 'Move cursor to end of document',
        example: 'In a multi-line document, press Ctrl+End to jump to the very end.',
        testText: 'Line 1: Start here\nLine 2: Middle content\nLine 3: End here - try Ctrl+End from anywhere'
    },
    {
        id: 'shift-home',
        key1: 'Shift',
        key2: 'Home',
        key3: '',
        platform: 'Windows',
        description: 'Select from cursor to beginning of line',
        example: 'Place cursor in middle of line and press Shift+Home to select to start.',
        testText: 'This is a test line for selecting text from cursor to beginning'
    },
    {
        id: 'shift-end',
        key1: 'Shift',
        key2: 'End',
        key3: '',
        platform: 'Windows',
        description: 'Select from cursor to end of line',
        example: 'Place cursor in middle of line and press Shift+End to select to end.',
        testText: 'This is a test line for selecting text from cursor to end'
    },

    // Windows System Shortcuts
    {
        id: 'win-pause',
        key1: 'Win',
        key2: 'Pause',
        key3: '',
        platform: 'Windows',
        description: 'Open System Properties',
        example: 'Press Win+Pause to quickly access system information, computer specs, and system settings.',
        testText: 'Try this shortcut to see your computer specifications'
    },
    {
        id: 'win-number',
        key1: 'Win',
        key2: '1-9',
        key3: '',
        platform: 'Windows',
        description: 'Launch or switch to taskbar application',
        example: 'Press Win+1 to open the first app in taskbar, Win+2 for second, etc.',
        testText: 'Pin your favorite apps to taskbar and use Win+Number to quickly switch'
    },
    {
        id: 'win-shift-number',
        key1: 'Win',
        key2: 'Shift',
        key3: '1-9',
        platform: 'Windows',
        description: 'Open new instance of taskbar application',
        example: 'If you have Chrome pinned as #1, Win+Shift+1 opens a new Chrome window.',
        testText: 'Use this to open multiple instances of the same application'
    },
    {
        id: 'alt-space',
        key1: 'Alt',
        key2: 'Space',
        key3: '',
        platform: 'Windows',
        description: 'Open window system menu',
        example: 'Press Alt+Space to access window controls (minimize, maximize, close) via keyboard.',
        testText: 'Try this in any window to access the system menu'
    },
    {
        id: 'win-up',
        key1: 'Win',
        key2: '↑',
        key3: '',
        platform: 'Windows',
        description: 'Maximize current window',
        example: 'Press Win+↑ to instantly maximize the current window.',
        testText: 'Test this with a non-maximized window'
    },
    {
        id: 'win-down',
        key1: 'Win',
        key2: '↓',
        key3: '',
        platform: 'Windows',
        description: 'Minimize or restore current window',
        example: 'Press Win+↓ to minimize maximized window or restore minimized window.',
        testText: 'Test this with a maximized window'
    },
    {
        id: 'win-left',
        key1: 'Win',
        key2: '←',
        key3: '',
        platform: 'Windows',
        description: 'Snap window to left half of screen',
        example: 'Press Win+← to snap current window to left half for side-by-side viewing.',
        testText: 'Perfect for multitasking with two windows'
    },
    {
        id: 'win-right',
        key1: 'Win',
        key2: '→',
        key3: '',
        platform: 'Windows',
        description: 'Snap window to right half of screen',
        example: 'Press Win+→ to snap current window to right half for side-by-side viewing.',
        testText: 'Perfect for multitasking with two windows'
    },
    {
        id: 'win-m',
        key1: 'Win',
        key2: 'M',
        key3: '',
        platform: 'Windows',
        description: 'Minimize all windows',
        example: 'Press Win+M to quickly minimize all open windows and see desktop.',
        testText: 'Great for quickly accessing desktop files'
    },
    {
        id: 'win-shift-m',
        key1: 'Win',
        key2: 'Shift',
        key3: 'M',
        platform: 'Windows',
        description: 'Restore minimized windows',
        example: 'After using Win+M, press Win+Shift+M to restore all minimized windows.',
        testText: 'Undoes the Win+M action'
    },

    // Windows Advanced Navigation
    {
        id: 'alt-f4',
        key1: 'Alt',
        key2: 'F4',
        key3: '',
        platform: 'Windows',
        description: 'Close current application',
        example: 'Press Alt+F4 to close the current application entirely (not just the window).',
        testText: 'Be careful - this closes the entire application!'
    },
    {
        id: 'ctrl-shift-esc',
        key1: 'Ctrl',
        key2: 'Shift',
        key3: 'Esc',
        platform: 'Windows',
        description: 'Open Task Manager directly',
        example: 'Press Ctrl+Shift+Esc to open Task Manager immediately without the security screen.',
        testText: 'Faster than Ctrl+Alt+Del for Task Manager'
    },
    {
        id: 'win-tab',
        key1: 'Win',
        key2: 'Tab',
        key3: '',
        platform: 'Windows',
        description: 'Open Task View (virtual desktops)',
        example: 'Press Win+Tab to see all open windows and virtual desktops in a overview.',
        testText: 'Great for managing multiple virtual desktops'
    },
    {
        id: 'win-comma',
        key1: 'Win',
        key2: ',',
        key3: '',
        platform: 'Windows',
        description: 'Temporarily peek at desktop',
        example: 'Hold Win+, to temporarily hide all windows and peek at desktop.',
        testText: 'Hold the keys to peek, release to restore windows'
    },

    // Chrome Advanced Navigation
    {
        id: 'ctrl-shift-t',
        key1: 'Ctrl',
        key2: 'Shift',
        key3: 'T',
        platform: 'Chrome',
        description: 'Reopen recently closed tab',
        example: 'Accidentally closed a tab? Press Ctrl+Shift+T to reopen the last closed tab.',
        testText: 'Close this tab, then use the shortcut to reopen it'
    },
    {
        id: 'ctrl-shift-delete',
        key1: 'Ctrl',
        key2: 'Shift',
        key3: 'Delete',
        platform: 'Chrome',
        description: 'Open Clear Browsing Data dialog',
        example: 'Press Ctrl+Shift+Delete to quickly access browser data clearing options.',
        testText: 'Fast way to clear cookies, cache, and browsing history'
    },
    {
        id: 'ctrl-u',
        key1: 'Ctrl',
        key2: 'U',
        key3: '',
        platform: 'Chrome',
        description: 'View page source',
        example: 'Press Ctrl+U to view the HTML source code of the current webpage.',
        testText: 'Useful for web developers and curious users'
    },
    {
        id: 'ctrl-shift-i',
        key1: 'Ctrl',
        key2: 'Shift',
        key3: 'I',
        platform: 'Chrome',
        description: 'Open Developer Tools',
        example: 'Press Ctrl+Shift+I to open Chrome DevTools for web development.',
        testText: 'Essential for web developers and debugging'
    },
    {
        id: 'ctrl-shift-j',
        key1: 'Ctrl',
        key2: 'Shift',
        key3: 'J',
        platform: 'Chrome',
        description: 'Open JavaScript Console',
        example: 'Press Ctrl+Shift+J to open the JavaScript console directly.',
        testText: 'Type JavaScript commands in the console'
    },
    {
        id: 'ctrl-r',
        key1: 'Ctrl',
        key2: 'R',
        key3: '',
        platform: 'Chrome',
        description: 'Reload current page',
        example: 'Press Ctrl+R to refresh the current webpage.',
        testText: 'Refresh this page to see any new content'
    },
    {
        id: 'ctrl-shift-r',
        key1: 'Ctrl',
        key2: 'Shift',
        key3: 'R',
        platform: 'Chrome',
        description: 'Hard reload (ignore cache)',
        example: 'Press Ctrl+Shift+R to reload page while ignoring cached content.',
        testText: 'Forces a complete reload from the server'
    },
    {
        id: 'ctrl-e',
        key1: 'Ctrl',
        key2: 'E',
        key3: '',
        platform: 'Chrome',
        description: 'Use selection for find',
        example: 'Select text on page, then press Ctrl+E to search for that text.',
        testText: 'Select "Chrome" in this text, then press Ctrl+E to find other instances'
    },
    {
        id: 'ctrl-g',
        key1: 'Ctrl',
        key2: 'G',
        key3: '',
        platform: 'Chrome',
        description: 'Find next occurrence',
        example: 'After searching with Ctrl+F, press Ctrl+G to find the next occurrence.',
        testText: 'Search for "the" and use Ctrl+G to cycle through matches'
    },
    {
        id: 'ctrl-shift-g',
        key1: 'Ctrl',
        key2: 'Shift',
        key3: 'G',
        platform: 'Chrome',
        description: 'Find previous occurrence',
        example: 'After searching with Ctrl+F, press Ctrl+Shift+G to find the previous occurrence.',
        testText: 'Search for "the" and use Ctrl+Shift+G to cycle backwards'
    },
    {
        id: 'f6',
        key1: 'F6',
        key2: '',
        key3: '',
        platform: 'Chrome',
        description: 'Jump to address bar',
        example: 'Press F6 to quickly select the address bar for typing a new URL.',
        testText: 'Faster than clicking on the address bar'
    },
    {
        id: 'ctrl-l',
        key1: 'Ctrl',
        key2: 'L',
        key3: '',
        platform: 'Chrome',
        description: 'Select address bar',
        example: 'Press Ctrl+L to select the address bar and start typing a new URL.',
        testText: 'Alternative to F6 for address bar access'
    },
    {
        id: 'ctrl-k',
        key1: 'Ctrl',
        key2: 'K',
        key3: '',
        platform: 'Chrome',
        description: 'Search from address bar',
        example: 'Press Ctrl+K to focus address bar and start a search query.',
        testText: 'Type your search terms directly'
    },

    // Universal Shortcuts
    {
        id: 'f2',
        key1: 'F2',
        key2: '',
        key3: '',
        platform: 'Windows',
        description: 'Rename selected file/folder',
        example: 'Select a file in File Explorer and press F2 to rename it quickly.',
        testText: 'Works in File Explorer and on Desktop'
    },
    {
        id: 'delete',
        key1: 'Delete',
        key2: '',
        key3: '',
        platform: 'Windows',
        description: 'Delete selected item to Recycle Bin',
        example: 'Select a file and press Delete to move it to Recycle Bin.',
        testText: 'Items can be restored from Recycle Bin'
    },
    {
        id: 'shift-delete',
        key1: 'Shift',
        key2: 'Delete',
        key3: '',
        platform: 'Windows',
        description: 'Permanently delete (bypass Recycle Bin)',
        example: 'Select a file and press Shift+Delete to permanently delete it.',
        testText: 'WARNING: This bypasses Recycle Bin - file cannot be easily restored!'
    },
    {
        id: 'alt-enter',
        key1: 'Alt',
        key2: 'Enter',
        key3: '',
        platform: 'Windows',
        description: 'Open Properties dialog',
        example: 'Select a file and press Alt+Enter to open its Properties dialog.',
        testText: 'Shows file details, permissions, and attributes'
    }
];

// Utility functions for working with shortcuts data
const ShortcutsDataUtil = {
    // Get all shortcuts
    getAllShortcuts() {
        return SHORTCUTS_DATA;
    },

    // Get shortcuts by platform
    getShortcutsByPlatform(platform) {
        if (platform === 'all') {
            return SHORTCUTS_DATA;
        }
        return SHORTCUTS_DATA.filter(shortcut => shortcut.platform.toLowerCase() === platform.toLowerCase());
    },

    // Get shortcut by ID
    getShortcutById(id) {
        return SHORTCUTS_DATA.find(shortcut => shortcut.id === id);
    },

    // Search shortcuts
    searchShortcuts(query) {
        if (!query) return SHORTCUTS_DATA;
        
        query = query.toLowerCase();
        return SHORTCUTS_DATA.filter(shortcut => 
            shortcut.description.toLowerCase().includes(query) ||
            shortcut.platform.toLowerCase().includes(query) ||
            shortcut.key1.toLowerCase().includes(query) ||
            shortcut.key2.toLowerCase().includes(query) ||
            (shortcut.key3 && shortcut.key3.toLowerCase().includes(query))
        );
    },

    // Format key combination for display
    formatKeyCombo(shortcut) {
        const keys = [shortcut.key1, shortcut.key2, shortcut.key3].filter(key => key);
        return keys.join(' + ');
    },

    // Get unique platforms
    getUniquePlatforms() {
        const platforms = [...new Set(SHORTCUTS_DATA.map(s => s.platform))];
        return ['all', ...platforms];
    },

    // Load learned shortcuts from localStorage
    getLearnedShortcuts() {
        try {
            const learned = localStorage.getItem('shortcut-zen-learned');
            return learned ? JSON.parse(learned) : [];
        } catch (e) {
            return [];
        }
    },

    // Save learned shortcuts to localStorage
    saveLearnedShortcuts(learnedIds) {
        try {
            localStorage.setItem('shortcut-zen-learned', JSON.stringify(learnedIds));
        } catch (e) {
            console.warn('Failed to save learned shortcuts to localStorage');
        }
    },

    // Toggle learned status of a shortcut
    toggleLearned(shortcutId) {
        const learned = this.getLearnedShortcuts();
        const index = learned.indexOf(shortcutId);
        
        if (index > -1) {
            learned.splice(index, 1);
        } else {
            learned.push(shortcutId);
        }
        
        this.saveLearnedShortcuts(learned);
        return learned;
    },

    // Check if shortcut is learned
    isLearned(shortcutId) {
        return this.getLearnedShortcuts().includes(shortcutId);
    },

    // Get statistics
    getStats() {
        const total = SHORTCUTS_DATA.length;
        const learned = this.getLearnedShortcuts().length;
        const percentage = total > 0 ? Math.round((learned / total) * 100) : 0;
        
        return {
            total,
            learned,
            percentage,
            remaining: total - learned
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SHORTCUTS_DATA, ShortcutsDataUtil };
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SHORTCUTS_DATA, ShortcutsDataUtil };
}
