# 🌸 Habitix - Digital Habit Tracker

A beautifully designed, minimal habit tracking application with a soft pastel aesthetic and cute floral illustrations. Perfect for students and anyone looking to build consistent daily habits.

## ✨ Features

### Core Functionality
- **Month/Year Selector** - Navigate through any month to view and manage habits
- **Daily Habit Tracker** - Interactive checkbox grid that automatically adjusts to the number of days in each month
- **Multiple Habits** - Create unlimited habits with custom names and pastel colors
- **Weekly To-Do List** - Quick reference for weekly tasks and goals
- **Progress Tracking** - Real-time calculation of completion rates

### Visual Elements
- **Streak Counter** - Tracks consecutive days of completing all habits
- **Daily Completion** - Shows completed habits for today
- **Monthly Progress** - Percentage-based monthly completion overview
- **Flower Bloom Indicator** - Unique visual representation where petals "bloom" as you complete more days
- **Completion Charts** - Individual progress bars for each habit
- **Achievement Badges** - Unlock badges for reaching milestones
- **Motivational Quotes** - Rotating inspirational messages

### Design Features
- **Soft Pastel Palette** - Blush pink, lavender, mint green, baby blue, butter yellow
- **Minimal & Clean** - Clutter-free interface with generous whitespace
- **Rounded Cards** - Soft shadows and smooth transitions throughout
- **Cute Floral Illustrations** - Subtle abstract flower decorations in corners
- **Light & Dark Mode** - Optional dark pastel theme for comfortable viewing
- **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop

## 🎨 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Blush Pink | #f0b0d4 | Primary accent, habit markers |
| Lavender | #d9b3e8 | Secondary accent, UI elements |
| Mint Green | #c8e6c9 | Progress indicators, stats |
| Baby Blue | #b3e5fc | Secondary progress, charts |
| Butter Yellow | #fff9c4 | Highlights, quote cards |

## 🚀 Getting Started

### Installation
1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. No installation or dependencies required!

### Creating Your First Habit
1. Click the **"+ Add Habit"** button in the Daily Habits Tracker section
2. Enter a habit name (e.g., "Morning Exercise", "Read")
3. Choose a pastel color that resonates with you
4. Click **"Add Habit"** to create

### Tracking Daily Progress
1. Click on the day numbers (1-31) under each habit to mark completion
2. The box will change color when marked as complete with a ✓ checkmark
3. Your streaks and stats update automatically

### Managing Weekly To-Do List
1. Click **"+ Add To-Do"** in the Weekly To-Do section
2. Type your weekly task
3. Check off items as you complete them
4. Click × to remove items

### Switching Months
1. Use the left/right arrow buttons to navigate months
2. The grid automatically updates to show the correct number of days
3. All your data persists across different months

### Dark Mode
1. Click the sun/moon icon in the header
2. The interface smoothly transitions to a dark pastel theme
3. Your preference is saved automatically

## 💾 Data Storage

All your habits, to-dos, and completion data are automatically saved to your browser's local storage. This means:
- ✅ Your data persists between sessions
- 🔒 Privacy: Your data stays on your device
- 💨 No server required - completely offline capable

## 📱 Device Compatibility

- **Desktop**: Full featured experience with responsive layout
- **Tablet**: Optimized grid layouts for touch interaction
- **Mobile**: Compact view with mobile-friendly spacing and buttons

## 🎯 Understanding the Dashboard

### Streak Counter (Top Left)
Shows the number of consecutive days where you've completed ALL habits. Perfect for maintaining momentum!

### Completed Today (Top Left)
Quick overview of how many habits you've checked off today out of your total.

### Monthly Progress (Top Left)
Percentage of days in the current month where all habits were completed.

### Weekly Summary
Shows completion statistics for each day of the week (Mon-Sun) with a visual progress bar.

### Flower Bloom Indicator (Monthly Dashboard)
A beautiful visual metaphor where the flower petals gradually "bloom" as you increase your completion rate throughout the month. By the end of the month with 100% completion, all 8 petals bloom!

### Habit Completion Chart
Individual progress bars for each habit showing what percentage of days in the month you've completed that specific habit.

### Achievement Badges
Badges unlock as you reach milestones:
- **Week Warrior**: Complete all habits for a full week
- **Month Master**: Complete all habits for the entire month
- **Perfect Day**: Complete all habits in a single day
- **Dedicated**: Maintain a 7-day streak

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Escape` | Close the Add Habit modal |
| `Enter` | Confirm adding a habit (when modal is open) |

## 🌟 Tips for Success

1. **Start Small** - Begin with 1-3 habits you genuinely want to build
2. **Be Consistent** - Track daily, even if you miss a day (just don't break the streak!)
3. **Mix Habits** - Combine physical (exercise), mental (learning), and wellness habits
4. **Review Weekly** - Check your weekly summary to identify patterns
5. **Celebrate Wins** - Notice the flower blooming as your streak grows!

## 🎨 Customization

The app uses CSS custom properties for easy customization:

### Changing the Color Palette
Edit the root variables in `styles.css`:
```css
:root {
    --primary-pink: #your-color;
    --primary-lavender: #your-color;
    /* ... etc */
}
```

### Adding More Habits
Simply add new habit colors by modifying the color options in the modal (index.html).

## 🔧 Technical Details

- **HTML5** - Semantic structure
- **CSS3** - Custom properties, gradients, animations
- **Vanilla JavaScript** - No dependencies required
- **LocalStorage API** - For data persistence
- **SVG Graphics** - Scalable flower illustrations
- **Responsive Design** - Mobile-first approach with breakpoints at 1024px, 768px, 480px

## 📊 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

## 📝 Future Feature Ideas

- Export habit data as PDF
- Share habit achievements with friends
- Customizable habit categories
- Notifications for daily reminders
- Cloud backup and sync
- Collaborative habit tracking
- Advanced analytics and insights

## 🎉 Credits

Designed and built with ❤️ for anyone looking to cultivate positive habits through beautiful, minimal design.

## 📄 License

Free to use and modify for personal and educational purposes.

---

**Remember**: Small steps lead to big changes. You've got this! 🌸✨
