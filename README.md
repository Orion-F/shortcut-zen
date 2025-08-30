# 🚀 Shortcut Zen

A modern, interactive web application for learning advanced keyboard shortcuts that will make you a power user. Built with clean HTML, CSS, and JavaScript featuring a sleek dark-themed glassmorphism design and an intuitive table interface.

![Shortcut Zen Preview](https://via.placeholder.com/800x400/6c63ff/ffffff?text=Shortcut+Zen+Advanced+Shortcuts)

## ✨ Features

### 🎓 Advanced Shortcuts Library
- **Lesser-Known Power Shortcuts**: Focus on advanced, highly useful shortcuts like Ctrl+Backspace for word deletion
- **Curated Collection**: Hand-picked shortcuts that experienced users actually need to know
- **Practical Examples**: Each shortcut comes with tailored examples showing exactly when and how to use it
- **Interactive Practice**: Click "Try It" to open a practice modal with real examples you can test

### 📊 Smart Table Interface
- **Sortable Columns**: Click any column header to sort by key combinations, platform, description, or learned status
- **Powerful Search**: Real-time search across all shortcut data
- **Platform Filtering**: Filter shortcuts by Windows, Chrome, or view all together
- **Progress Tracking**: Check off shortcuts as you learn them with persistent storage

### 🎯 Practice-Focused Design
- **Real Practice Examples**: Each shortcut opens a modal with specific text examples to practice on
- **Contextual Learning**: Examples show real-world scenarios where the shortcut is most useful
- **Progress Persistence**: Your learned shortcuts are saved locally and persist between sessions
- **Visual Feedback**: Clear indicators for learned vs. unlearned shortcuts

### 🎨 Modern UI Features
- **Glassmorphism Design**: Beautiful translucent interface with backdrop blur effects
- **Dark Theme**: Easy on the eyes with a sophisticated color scheme
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Engaging transitions and micro-interactions
- **Accessibility Ready**: Keyboard navigation and screen reader friendly

## 🛠️ Tech Stack

- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern features including CSS Grid, Flexbox, and backdrop-filter
- **Vanilla JavaScript**: Clean, modular ES6+ code without dependencies
- **LocalStorage**: Persistent progress tracking without requiring a backend
- **Progressive Web App**: Service worker ready for offline capabilities

## 📁 Project Structure

```
shortcut-zen/
├── index.html              # Main HTML file with table interface
├── css/
│   └── styles.css          # Complete stylesheet with glassmorphism design
├── js/
│   ├── shortcuts-data.js   # Advanced shortcuts data and utilities
│   └── app.js             # Main application logic for table interface
├── manifest.json          # PWA manifest
├── sw.js                  # Service worker for offline functionality
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Basic web server (for local development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/shortcut-zen.git
   cd shortcut-zen
   ```

2. **Serve the files**
   
   **Option 1: Using the demo scripts**
   ```bash
   # On Windows
   demo.bat
   
   # On Linux/Mac
   chmod +x demo.sh
   ./demo.sh
   ```
   
   **Option 2: Using Python (if installed)**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   **Option 3: Using Node.js (if installed)**
   ```bash
   npx serve .
   ```
   
   **Option 4: Using Live Server in VS Code**
   - Install the "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

3. **Open in browser**
   ```
   http://localhost:8000
   ```

### GitHub Pages Deployment

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages section
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click Save

3. **Access your live site**
   ```
   https://yourusername.github.io/shortcut-zen
   ```

## 📱 How to Use

### Main Interface
1. **Browse Shortcuts**: View all shortcuts in an organized, sortable table
2. **Search**: Use the search box to find specific shortcuts or descriptions
3. **Filter**: Select platform (Windows, Chrome, or All) from the dropdown
4. **Sort**: Click any column header to sort the table
5. **Mark as Learned**: Check the checkbox when you've mastered a shortcut

### Practice Mode
1. **Click "Try It"**: Opens a practice modal for any shortcut
2. **Read the Example**: Each modal shows exactly how to use the shortcut
3. **Practice**: Use the provided text area with sample text to try the shortcut
4. **Mark as Learned**: Click the button to mark your progress

### Progress Tracking
- **Visual Indicators**: Learned shortcuts are highlighted in green
- **Statistics**: Header shows your overall progress (X / Y learned, percentage)
- **Persistent Storage**: Progress is saved locally in your browser
- **Reset Option**: Reset all progress if you want to start over

## � Featured Shortcuts

### Advanced Text Editing
- **Ctrl + Backspace**: Delete entire word to the left
- **Ctrl + Delete**: Delete entire word to the right
- **Ctrl + Arrow Keys**: Jump between words quickly
- **Ctrl + Shift + Arrow**: Select words efficiently

### System Shortcuts
- **Win + Number Keys**: Launch taskbar applications instantly
- **Win + Arrow Keys**: Snap windows and manage screen space
- **Alt + Space**: Access window system menu via keyboard

### Browser Power Features
- **Ctrl + Shift + T**: Reopen closed tabs
- **Ctrl + Shift + Delete**: Quick access to clear browsing data
- **F6**: Jump to address bar instantly

## 🔧 Customization

### Adding New Shortcuts
Edit `js/shortcuts-data.js` to add new shortcuts:

```javascript
{
    id: 'unique-id',
    key1: 'Ctrl',
    key2: 'Backspace',
    key3: '', // Optional third key
    platform: 'Windows',
    description: 'Delete entire word to the left of cursor',
    example: 'Type some text and place cursor after a word. Press Ctrl+Backspace to delete it.',
    testText: 'Practice deleting words in this sample text'
}
```

### Styling Modifications
Modify CSS custom properties in `css/styles.css`:

```css
:root {
    --primary-bg: #0a0a0f;
    --accent-color: #6c63ff;
    /* ... other variables */
}
```

### Functionality Extensions
Extend the `ShortcutZenApp` class in `js/app.js` to add new features.

## 🌟 Browser Support

- **Chrome/Chromium**: Full support
- **Firefox**: Full support  
- **Safari**: Full support (iOS 14.5+)
- **Edge**: Full support

## 📈 Why These Shortcuts?

Unlike basic shortcuts everyone knows (Ctrl+C, Ctrl+V), Shortcut Zen focuses on:

1. **Word-Level Editing**: Ctrl+Backspace, Ctrl+Delete for efficient text editing
2. **Advanced Navigation**: Ctrl+Arrow keys for word jumping
3. **System Management**: Win+Number keys for instant app switching
4. **Window Management**: Win+Arrow keys for efficient screen organization
5. **Browser Power Features**: Advanced Chrome shortcuts for web productivity

These shortcuts can dramatically improve your computing efficiency once mastered.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🎯 Future Enhancements

- [ ] Additional platforms (Mac, Linux, VS Code)
- [ ] Import/export learned shortcuts
- [ ] Keyboard shortcut detection and suggestions
- [ ] Gamification with achievements and streaks
- [ ] Community-contributed shortcuts
- [ ] Offline mode with full PWA capabilities
- [ ] Multiple language support

## 💡 Philosophy

Shortcut Zen believes that knowing advanced keyboard shortcuts is what separates casual computer users from power users. By focusing on lesser-known but highly practical shortcuts, we help users develop muscle memory for commands that can save hours of time each week.

---

**Made with ⚡ by developers, for power users.**

*Star this repo if you found it helpful! ⭐*
