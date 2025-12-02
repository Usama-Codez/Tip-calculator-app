# Tip Calculator App 🧮

A fully functional tip calculator app built with HTML, CSS, and JavaScript. This project allows users to calculate tip amounts and total costs per person with real-time validation and responsive design.

## 📸 Preview

![Tip Calculator App](./design/desktop-design-completed.jpg)

## 🚀 Features

- **Bill Input**: Enter the total bill amount
- **Tip Selection**: Choose from preset tip percentages (5%, 10%, 15%, 25%, 50%) or enter a custom amount
- **People Count**: Specify the number of people splitting the bill
- **Real-time Calculations**: Automatically calculates tip amount and total per person
- **Input Validation**: Displays error messages for invalid inputs (e.g., zero people)
- **Reset Functionality**: Clear all inputs and results with one click
- **Responsive Design**: Works seamlessly on mobile (375px) and desktop (1440px+) devices
- **Interactive UI**: Hover states and active states for all interactive elements

## 🛠️ Built With

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox
- **JavaScript (ES6)** - DOM manipulation and event handling
- **Google Fonts** - Space Mono (700 weight)

## 🎨 Design

This project follows the Frontend Mentor design specifications:

### Color Palette

- Primary: `hsl(172, 67%, 45%)` - Strong Cyan
- Neutral: `hsl(183, 100%, 15%)` - Very Dark Cyan
- Grey tones for text and backgrounds

### Typography

- Font Family: Space Mono
- Font Weight: 700
- Input Size: 24px

## 📂 Project Structure

```
Tip-calculator-app/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling with responsive design
├── script.js           # JavaScript logic for calculations
├── images/             # Icons and assets
│   ├── logo.svg
│   ├── icon-dollar.svg
│   ├── icon-person.svg
│   └── favicon-32x32.png
├── design/             # Design reference images
└── README.md           # Project documentation
```

## 💻 How to Use

1. **Clone or download** this repository
2. Open `index.html` in your web browser
3. Enter the bill amount
4. Select a tip percentage or enter a custom amount
5. Enter the number of people
6. View the calculated tip amount and total per person
7. Click "RESET" to clear all fields and start over

## 🔍 Key Functionalities

- **Real-time Calculation**: Updates instantly as you type
- **Error Handling**: Validates number of people (cannot be zero)
- **Active State Management**: Highlights selected tip percentage
- **Responsive Layout**: Adapts to different screen sizes
- **Reset Button**: Disabled when no inputs are present, enabled when data is entered

## 👨‍💻 Developer

**Usama Akram**

- GitHub: [@usama-codez](https://github.com/usama-codez)

## 🙏 Acknowledgments

Challenge by [Frontend Mentor](https://www.frontendmentor.io?ref=challenge)
