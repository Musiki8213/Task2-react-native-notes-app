# Cloud 9 - Notes App

A modern, luxurious note-taking application with a beautiful glassmorphism design and monochromatic blue-grey aesthetic. Built with React Native and Expo for cross-platform compatibility (iOS, Android, and Web).

![Cloud 9](https://img.shields.io/badge/Cloud-9-blue?style=for-the-badge)
![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB?style=for-the-badge&logo=react)
![Expo](https://img.shields.io/badge/Expo-54.0.29-000020?style=for-the-badge&logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-3178C6?style=for-the-badge&logo=typescript)

## ✨ Features

### Core Functionality
- 📝 **Create, Edit & Delete Notes** - Full CRUD operations for your notes
- 🏷️ **Category Organization** - Organize notes by category (Work, Study, Personal)
- 🔍 **Search & Filter** - Quickly find notes with real-time search
- 📅 **Sort Options** - Sort notes by date (newest/oldest)
- 👤 **User Authentication** - Secure login and registration system
- 📱 **Profile Management** - Update your profile information

### Design Features
- 🎨 **Glassmorphism UI** - Beautiful frosted glass effects with backdrop blur
- 🌊 **3D Geometric Backgrounds** - Subtle animated background shapes
- 🎯 **Monochromatic Design** - Elegant blue-grey color palette
- 📱 **Responsive Design** - Optimized for mobile, tablet, and desktop
- ✨ **Smooth Animations** - Polished transitions and interactions
- 🎭 **Category Icons** - Visual indicators for note categories

### User Experience
- 🚀 **Floating Action Button** - Quick access to create new notes
- 👁️ **Full Note View** - Modal view to read complete notes
- 🎨 **Intuitive Navigation** - Clean and minimal interface
- ⚡ **Fast Performance** - Optimized for smooth user experience

## 🎨 Design System

### Color Palette
The app uses a monochromatic blue-grey palette:

- **Very Light Grey-Blue**: `#CED6DB`
- **Light Blue-Grey**: `#91A3B6`
- **Medium Blue-Grey**: `#5F6F92`
- **Dark Navy Blue**: `#37406E`
- **Very Dark Navy**: `#1A1A4A`
- **Extremely Dark Blue**: `#0C0726`
- **Pure Black**: `#000001`

### Glassmorphism Effects
- Semi-transparent panels with backdrop blur
- Layered depth with soft shadows
- Smooth rounded corners
- Elegant border highlights

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd notes-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

4. **Run on your preferred platform**
   - **Web**: Press `w` in the terminal or visit the URL shown
   - **iOS Simulator**: Press `i` (requires Xcode on macOS)
   - **Android Emulator**: Press `a` (requires Android Studio)
   - **Physical Device**: Scan the QR code with Expo Go app

### Available Scripts

```bash
npm start          # Start Expo development server
npm run android    # Start on Android emulator
npm run ios        # Start on iOS simulator
npm run web        # Start web version
npm run lint       # Run ESLint
```

## 📱 Usage

### Creating an Account
1. Launch the app and you'll see the landing page
2. Tap "Create Account" to register
3. Enter your username, email, and password
4. You'll be redirected to login after successful registration

### Creating Notes
1. After logging in, you'll see your notes dashboard
2. Tap the floating action button (+) in the bottom right
3. Enter a title (optional) and content
4. Select a category (Work, Study, or Personal)
5. Tap "Save Note"

### Viewing Notes
- **Quick View**: See note previews on the dashboard
- **Full View**: Tap any note card or the "View Full Note" button to see the complete note in a modal

### Editing Notes
1. Tap the edit icon (pencil) on any note card
2. Modify the title, content, or category
3. Tap "Save Changes"

### Searching Notes
- Use the search bar at the top of the dashboard
- Search filters by title and content in real-time

### Managing Profile
1. Tap the profile icon in the header
2. Update your username, email, or password
3. Tap "Update Profile" to save changes
4. Use "Logout" to sign out

## 🏗️ Project Structure

```
notes-app/
├── app/                    # Main application screens
│   ├── (auth)/            # Authentication screens
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (landing)/         # Landing page
│   │   └── index.tsx
│   └── (tabs)/            # Main app screens
│       ├── index.tsx       # Notes dashboard
│       ├── add-note.tsx    # Create note
│       ├── edit-note.tsx   # Edit note
│       └── profile.tsx     # User profile
├── components/            # Reusable components
│   └── glass/             # Glassmorphism components
│       ├── GlassCard.tsx
│       ├── GlassButton.tsx
│       ├── GlassInput.tsx
│       ├── CategoryIcon.tsx
│       ├── FloatingActionButton.tsx
│       └── BackgroundShapes.tsx
├── constants/             # Theme and constants
│   └── cloud9-theme.ts     # Design system
├── src/                    # Source files
│   └── context/           # React contexts
│       └── AuthContext.tsx # Authentication context
└── assets/                 # Images and assets
```

## 🛠️ Tech Stack

- **Framework**: React Native 0.81.5
- **Runtime**: Expo 54.0.29
- **Language**: TypeScript 5.9.2
- **Routing**: Expo Router 6.0.20
- **Storage**: AsyncStorage
- **Icons**: Expo Vector Icons
- **Navigation**: React Navigation

## 🎯 Key Components

### GlassCard
Reusable card component with glassmorphism effects, supports light/medium/dark variants.

### GlassButton
Styled button component with three variants:
- **Primary**: Dark gradient with white text
- **Secondary**: Glass effect with border
- **Outline**: Transparent with border

### GlassInput
Input field with glassmorphism styling and label support.

### CategoryIcon
Visual icons for note categories (Work, Study, Personal).

### FloatingActionButton
Fixed-position button for quick actions (create note).

### BackgroundShapes
3D geometric shapes for background decoration (web only).

## 📦 Data Storage

The app uses AsyncStorage for local data persistence:
- User accounts and authentication
- Notes and their metadata
- User preferences

**Note**: Data is stored locally on the device. For production use, consider implementing cloud sync.

## 🎨 Customization

### Changing Colors
Edit `constants/cloud9-theme.ts` to modify the color palette:

```typescript
primary: {
  500: '#5F6F92', // Main primary color
  600: '#37406E', // Darker shade
  // ... more shades
}
```

### Adjusting Glass Effects
Modify blur and opacity in the theme file:

```typescript
glass: {
  light: 'rgba(206, 214, 219, 0.2)',
  medium: 'rgba(206, 214, 219, 0.3)',
  // ...
}
blur: {
  light: 10,
  medium: 20,
  heavy: 40,
}
```

## 🐛 Known Issues

- Background shapes only render on web platform
- Some TypeScript style type warnings (non-blocking)

## 🔮 Future Enhancements

- [ ] Cloud sync functionality
- [ ] Rich text editing
- [ ] Note attachments (images, files)
- [ ] Tags and advanced filtering
- [ ] Dark/light theme toggle
- [ ] Export notes (PDF, Markdown)
- [ ] Note sharing
- [ ] Reminders and notifications

## 📄 License

This project is private and proprietary.

## 👥 Contributing

This is a private project. Contributions are not currently accepted.

## 🙏 Acknowledgments

- Design inspired by modern glassmorphism trends
- Built with Expo and React Native
- Icons provided by Expo Vector Icons

---

**Cloud 9** - Your notes, elevated. ✨
