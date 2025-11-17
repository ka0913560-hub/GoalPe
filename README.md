# GoalPe - Micro-Savings App

A modern, accessible React application for smart micro-savings with visual progress tracking, group savings, and voice support.

## ✨ Features

### Core Features
- 🎯 **Goal Creation & Tracking** - Set and monitor savings goals
- 📊 **Visual Analytics** - Thermometer visualization, donut charts, and bar charts
- 💰 **Quick Save** - Save ₹20 instantly to your goals
- 👥 **Savings Groups** - Join community groups for collaborative savings
- 🎤 **Voice Commands** - Control the app with voice (Beta)
- 🔊 **Voice Feedback** - Hindi voice notifications for actions

### UI Enhancements
- 🌓 **Dark Mode** - Auto-detect system theme with manual toggle
- ⚡ **High Contrast Mode** - Enhanced accessibility for better visibility
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ✨ **Smooth Animations** - Polished transitions and micro-interactions
- 🎨 **Modern Design** - Gradient logos, shadow effects, and clean UI

### Accessibility
- ♿ Large tap targets (≥ 44px)
- ⌨️ Full keyboard navigation support
- 🔍 High contrast mode for visibility
- 📢 ARIA labels and semantic HTML

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 🎯 Usage

### First Time Setup
- Complete the 3-screen onboarding flow
- Learn about micro-savings and community features

### Creating Goals
1. Click "Create Goal" in navigation
2. Enter goal name, target amount, and frequency
3. Click "Create Goal" to save

### Saving Money
- Click "+Save ₹20" on any goal card
- Use "Quick Save" button in header for instant save
- Balance is automatically deducted

### Voice Commands (Beta)
Click the 🎤 icon in header to enable voice commands:
- "Save twenty rupees" - Save ₹20 to first goal
- "Create a goal" - Navigate to goal creation
- "Show groups" - Navigate to groups page
- "Go home" - Return to home page

### Theme Customization
- 🌙/☀️ Toggle dark mode
- ⚡ Toggle high contrast mode
- Settings saved automatically in localStorage

## 📊 Analytics

### Charts Available
- **Donut Chart** - Visualize saved vs remaining for main goal
- **Bar Chart** - Weekly savings trend (last 7 days)

## 🏗️ Project Structure

```
goalpe/
├── src/
│   ├── components/
│   │   ├── Logo.jsx           # Brand logo component
│   │   ├── Thermometer.jsx    # Progress thermometer
│   │   ├── GoalCard.jsx       # Individual goal cards
│   │   ├── DonutChart.jsx     # Donut chart visualization
│   │   └── BarChart.jsx       # Bar chart for trends
│   ├── pages/
│   │   ├── Home.jsx           # Main dashboard
│   │   ├── CreateGoal.jsx     # Goal creation form
│   │   ├── Groups.jsx         # Savings groups
│   │   └── onboarding/
│   │       ├── Welcome.jsx
│   │       ├── SmartSavings.jsx
│   │       └── CommunityGroups.jsx
│   ├── utils/
│   │   ├── voice.js           # Voice feedback utilities
│   │   └── voiceCommands.js   # Voice command recognition
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── styles.css             # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Color Palette

### Brand Colors
- **Blue**: `#2563eb` - Primary actions, navigation
- **Green**: `#10b981` - Success, savings, growth
- **Yellow**: `#f59e0b` - Warning, progress medium

### Semantic Colors
- **Income**: Green - Money coming in
- **Expense**: Red - Money going out
- **Savings**: Blue - Money saved

## 🛠️ Technologies

- **React 18** - UI library
- **Vite 5** - Build tool
- **Chart.js 4** - Data visualization
- **Web Speech API** - Voice features
- **CSS Variables** - Theme system

## 📝 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

**Note**: Voice commands require browser support for Web Speech API (Chrome/Edge recommended).

## 🤝 Contributing

This is a hackathon demo project. Feel free to fork and customize!

## 📄 License

MIT License - Free to use and modify

## 🎉 Acknowledgments

Built for demonstrating micro-savings and fintech UX patterns.

---

**GoalPe** - Save Smart, Achieve Goals Together! 🚀
