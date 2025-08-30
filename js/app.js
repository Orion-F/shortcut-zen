// Shortcut Zen - Table-based Application
// This file contains the main application logic for the table interface

class ShortcutZenApp {
    constructor() {
        this.currentFilter = 'all';
        this.currentSort = { column: null, direction: 'asc' };
        this.searchQuery = '';
        this.showLearnedOnly = false;
        this.filteredShortcuts = [];
        
        this.init();
    }

    init() {
        this.setupElements();
        this.bindEvents();
        this.populatePlatformFilter();
        this.renderTable();
        this.updateStats();
    }

    setupElements() {
        this.elements = {
            searchInput: document.getElementById('search-input'),
            platformFilter: document.getElementById('platform-filter'),
            showLearnedBtn: document.getElementById('show-learned'),
            resetProgressBtn: document.getElementById('reset-progress'),
            shortcutsTable: document.getElementById('shortcuts-table'),
            shortcutsTbody: document.getElementById('shortcuts-tbody'),
            progressText: document.getElementById('progress-text'),
            learnedCount: document.getElementById('learned-count'),
            modalOverlay: document.getElementById('modal-overlay'),
            modalTitle: document.getElementById('modal-title'),
            modalKeys: document.getElementById('modal-keys'),
            modalDescription: document.getElementById('modal-description'),
            modalPlatform: document.getElementById('modal-platform'),
            modalExample: document.getElementById('modal-example'),
            practiceTextarea: document.getElementById('practice-textarea'),
            modalClose: document.getElementById('modal-close'),
            modalCloseBtn: document.getElementById('modal-close-btn'),
            markLearnedBtn: document.getElementById('mark-learned')
        };
    }

    bindEvents() {
        // Search input
        this.elements.searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value;
            this.renderTable();
        });

        // Platform filter
        this.elements.platformFilter.addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.renderTable();
        });

        // Show learned toggle
        this.elements.showLearnedBtn.addEventListener('click', () => {
            this.showLearnedOnly = !this.showLearnedOnly;
            this.elements.showLearnedBtn.classList.toggle('active', this.showLearnedOnly);
            this.elements.showLearnedBtn.textContent = this.showLearnedOnly ? 'Show All' : 'Show Learned Only';
            this.renderTable();
        });

        // Reset progress
        this.elements.resetProgressBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all your progress? This cannot be undone.')) {
                ShortcutsDataUtil.saveLearnedShortcuts([]);
                this.renderTable();
                this.updateStats();
                this.showNotification('Progress reset successfully!', 'success');
            }
        });

        // Table sorting
        document.querySelectorAll('.sortable').forEach(header => {
            header.addEventListener('click', () => {
                const column = header.dataset.column;
                this.sortTable(column);
            });
        });

        // Modal events
        this.elements.modalClose.addEventListener('click', () => this.closeModal());
        this.elements.modalCloseBtn.addEventListener('click', () => this.closeModal());
        this.elements.modalOverlay.addEventListener('click', (e) => {
            if (e.target === this.elements.modalOverlay) {
                this.closeModal();
            }
        });

        // Mark as learned button
        this.elements.markLearnedBtn.addEventListener('click', () => {
            if (this.currentShortcut) {
                const learned = ShortcutsDataUtil.toggleLearned(this.currentShortcut.id);
                const isLearned = learned.includes(this.currentShortcut.id);
                this.elements.markLearnedBtn.textContent = isLearned ? 'Mark as Not Learned' : 'Mark as Learned';
                this.renderTable();
                this.updateStats();
                this.showNotification(
                    isLearned ? 'Marked as learned!' : 'Removed from learned',
                    isLearned ? 'success' : 'info'
                );
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.elements.modalOverlay.classList.contains('active')) {
                this.closeModal();
            }
        });

        // Setup practice textarea with sample text
        this.elements.practiceTextarea.addEventListener('focus', () => {
            if (this.currentShortcut && this.currentShortcut.testText) {
                if (this.elements.practiceTextarea.value === '' || 
                    this.elements.practiceTextarea.value === 'Practice area - try the shortcut here!') {
                    this.elements.practiceTextarea.value = this.currentShortcut.testText;
                    // Select all text for easy replacement
                    this.elements.practiceTextarea.select();
                }
            }
        });
    }

    populatePlatformFilter() {
        const platforms = ShortcutsDataUtil.getUniquePlatforms();
        platforms.forEach(platform => {
            const option = document.createElement('option');
            option.value = platform;
            option.textContent = platform === 'all' ? 'All Platforms' : platform;
            this.elements.platformFilter.appendChild(option);
        });
    }

    getFilteredShortcuts() {
        let shortcuts = ShortcutsDataUtil.getShortcutsByPlatform(this.currentFilter);

        // Apply search filter
        if (this.searchQuery) {
            shortcuts = ShortcutsDataUtil.searchShortcuts(this.searchQuery);
            if (this.currentFilter !== 'all') {
                shortcuts = shortcuts.filter(s => s.platform.toLowerCase() === this.currentFilter.toLowerCase());
            }
        }

        // Apply learned filter
        if (this.showLearnedOnly) {
            const learnedIds = ShortcutsDataUtil.getLearnedShortcuts();
            shortcuts = shortcuts.filter(s => learnedIds.includes(s.id));
        }

        return shortcuts;
    }

    sortTable(column) {
        if (this.currentSort.column === column) {
            this.currentSort.direction = this.currentSort.direction === 'asc' ? 'desc' : 'asc';
        } else {
            this.currentSort.column = column;
            this.currentSort.direction = 'asc';
        }

        // Update sort indicators
        document.querySelectorAll('.sortable').forEach(header => {
            header.classList.remove('asc', 'desc');
            if (header.dataset.column === column) {
                header.classList.add(this.currentSort.direction);
            }
        });

        this.renderTable();
    }

    renderTable() {
        this.filteredShortcuts = this.getFilteredShortcuts();

        // Sort shortcuts
        if (this.currentSort.column) {
            this.filteredShortcuts.sort((a, b) => {
                let valueA = a[this.currentSort.column] || '';
                let valueB = b[this.currentSort.column] || '';

                // Special handling for learned column
                if (this.currentSort.column === 'learned') {
                    const learnedIds = ShortcutsDataUtil.getLearnedShortcuts();
                    valueA = learnedIds.includes(a.id) ? 1 : 0;
                    valueB = learnedIds.includes(b.id) ? 1 : 0;
                }

                if (typeof valueA === 'string') {
                    valueA = valueA.toLowerCase();
                    valueB = valueB.toLowerCase();
                }

                if (this.currentSort.direction === 'asc') {
                    return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
                } else {
                    return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
                }
            });
        }

        // Generate table rows
        const learnedIds = ShortcutsDataUtil.getLearnedShortcuts();
        this.elements.shortcutsTbody.innerHTML = this.filteredShortcuts.map(shortcut => {
            const isLearned = learnedIds.includes(shortcut.id);
            return `
                <tr class="${isLearned ? 'learned' : ''}" data-shortcut-id="${shortcut.id}">
                    <td>
                        <input type="checkbox" class="learned-checkbox" 
                               ${isLearned ? 'checked' : ''} 
                               data-shortcut-id="${shortcut.id}">
                    </td>
                    <td>
                        <span class="key-cell">${shortcut.key1}</span>
                    </td>
                    <td>
                        <span class="key-cell ${shortcut.key2 ? '' : 'empty'}">${shortcut.key2 || '—'}</span>
                    </td>
                    <td>
                        <span class="key-cell ${shortcut.key3 ? '' : 'empty'}">${shortcut.key3 || '—'}</span>
                    </td>
                    <td>
                        <span class="platform-cell ${shortcut.platform.toLowerCase()}">${shortcut.platform}</span>
                    </td>
                    <td class="description-cell">${shortcut.description}</td>
                    <td>
                        <button class="try-btn" data-shortcut-id="${shortcut.id}">Try It</button>
                    </td>
                </tr>
            `;
        }).join('');

        // Bind checkbox events
        document.querySelectorAll('.learned-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const shortcutId = e.target.dataset.shortcutId;
                const learned = ShortcutsDataUtil.toggleLearned(shortcutId);
                const isLearned = learned.includes(shortcutId);
                
                // Update row appearance
                const row = e.target.closest('tr');
                row.classList.toggle('learned', isLearned);
                
                this.updateStats();
                this.showNotification(
                    isLearned ? 'Marked as learned!' : 'Removed from learned',
                    isLearned ? 'success' : 'info'
                );
            });
        });

        // Bind try button events
        document.querySelectorAll('.try-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const shortcutId = e.target.dataset.shortcutId;
                this.openModal(shortcutId);
            });
        });

        // Add fade-in animation to new rows
        setTimeout(() => {
            document.querySelectorAll('#shortcuts-tbody tr').forEach(row => {
                row.classList.add('fade-in');
            });
        }, 10);
    }

    openModal(shortcutId) {
        this.currentShortcut = ShortcutsDataUtil.getShortcutById(shortcutId);
        if (!this.currentShortcut) return;

        // Populate modal content
        this.elements.modalTitle.textContent = 'Practice: ' + this.currentShortcut.description;
        this.elements.modalKeys.textContent = ShortcutsDataUtil.formatKeyCombo(this.currentShortcut);
        this.elements.modalDescription.textContent = this.currentShortcut.description;
        this.elements.modalPlatform.textContent = this.currentShortcut.platform;
        this.elements.modalExample.textContent = this.currentShortcut.example;
        
        // Reset practice textarea
        this.elements.practiceTextarea.value = 'Practice area - try the shortcut here!';
        
        // Update mark as learned button
        const isLearned = ShortcutsDataUtil.isLearned(shortcutId);
        this.elements.markLearnedBtn.textContent = isLearned ? 'Mark as Not Learned' : 'Mark as Learned';

        // Show modal
        this.elements.modalOverlay.classList.add('active');
        
        // Focus on textarea after a short delay
        setTimeout(() => {
            this.elements.practiceTextarea.focus();
        }, 300);
    }

    closeModal() {
        this.elements.modalOverlay.classList.remove('active');
        this.currentShortcut = null;
    }

    updateStats() {
        const stats = ShortcutsDataUtil.getStats();
        this.elements.progressText.textContent = `${stats.learned} / ${stats.total} (${stats.percentage}%)`;
        this.elements.learnedCount.textContent = stats.learned;
    }

    showNotification(message, type = 'info', duration = 3000) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: type === 'success' ? 'var(--success-color)' : 
                       type === 'error' ? 'var(--error-color)' : 
                       'var(--accent-color)',
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: 'var(--radius-lg)',
            zIndex: '1001',
            opacity: '0',
            transform: 'translateX(100%)',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            fontSize: '0.9rem',
            fontWeight: '600',
            maxWidth: '300px'
        });
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, duration);
    }
}

// Utility functions for enhanced user experience
class UIUtils {
    static highlightText(element, searchTerm) {
        if (!searchTerm) return;
        
        const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        element.innerHTML = element.textContent.replace(regex, '<mark style="background: var(--accent-color); color: white; padding: 0.1em 0.2em; border-radius: 3px;">$1</mark>');
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static getKeyboardLayout() {
        // Detect if user might be using a different keyboard layout
        return navigator.language || 'en-US';
    }

    static copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                console.log('Copied to clipboard:', text);
            });
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }
    }

    static formatShortcutForPlatform(shortcut, platform = 'windows') {
        // Convert shortcuts for different platforms if needed
        if (platform === 'mac') {
            return shortcut.replace(/Ctrl/g, 'Cmd').replace(/Alt/g, 'Option');
        }
        return shortcut;
    }
}

// Performance monitoring
class PerformanceMonitor {
    static trackUserAction(action, shortcutId) {
        const timestamp = new Date().toISOString();
        const data = {
            action,
            shortcutId,
            timestamp,
            userAgent: navigator.userAgent,
            viewport: `${window.innerWidth}x${window.innerHeight}`
        };
        
        // Store in localStorage for analytics
        try {
            const analytics = JSON.parse(localStorage.getItem('shortcut-zen-analytics') || '[]');
            analytics.push(data);
            
            // Keep only last 100 actions
            if (analytics.length > 100) {
                analytics.splice(0, analytics.length - 100);
            }
            
            localStorage.setItem('shortcut-zen-analytics', JSON.stringify(analytics));
        } catch (e) {
            console.warn('Failed to store analytics data');
        }
    }

    static getUsageStats() {
        try {
            const analytics = JSON.parse(localStorage.getItem('shortcut-zen-analytics') || '[]');
            const stats = {
                totalActions: analytics.length,
                uniqueShortcuts: new Set(analytics.map(a => a.shortcutId)).size,
                lastActivity: analytics.length > 0 ? analytics[analytics.length - 1].timestamp : null,
                mostUsedShortcuts: {}
            };

            // Count shortcut usage
            analytics.forEach(action => {
                if (action.shortcutId) {
                    stats.mostUsedShortcuts[action.shortcutId] = 
                        (stats.mostUsedShortcuts[action.shortcutId] || 0) + 1;
                }
            });

            return stats;
        } catch (e) {
            return { totalActions: 0, uniqueShortcuts: 0, lastActivity: null, mostUsedShortcuts: {} };
        }
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create the main app instance
    window.shortcutZenApp = new ShortcutZenApp();
    
    // Track initial page load
    PerformanceMonitor.trackUserAction('page_load', null);
    
    // Show welcome notification after a delay
    setTimeout(() => {
        const stats = ShortcutsDataUtil.getStats();
        if (stats.learned === 0) {
            window.shortcutZenApp.showNotification(
                '🚀 Welcome to Shortcut Zen! Click "Try It" on any shortcut to practice.',
                'success',
                5000
            );
        } else {
            window.shortcutZenApp.showNotification(
                `📈 Welcome back! You've learned ${stats.learned} shortcuts so far.`,
                'info',
                4000
            );
        }
    }, 1000);

    // Add keyboard shortcuts for the app itself
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            document.getElementById('search-input').focus();
        }

        // Esc to clear search
        if (e.key === 'Escape' && e.target === document.getElementById('search-input')) {
            e.target.value = '';
            e.target.dispatchEvent(new Event('input'));
        }
    });

    // Add periodic stats update
    setInterval(() => {
        window.shortcutZenApp.updateStats();
    }, 30000); // Update every 30 seconds

    console.log('🚀 Shortcut Zen initialized successfully!');
    console.log('📊 Usage Stats:', PerformanceMonitor.getUsageStats());
});

// Export for testing or external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ShortcutZenApp, UIUtils, PerformanceMonitor };
}
