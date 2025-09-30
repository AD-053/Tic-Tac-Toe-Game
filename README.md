# Tic-Tac-Toe Game 🎮

A classic Tic-Tac-Toe game built with HTML, CSS, and JavaScript. This interactive web-based game allows two players to play the traditional 3x3 grid game with a modern, responsive design.

## 🎯 Features

- **Two-Player Gameplay**: Players alternate between X and O
- **Visual Feedback**: Different colors for X (yellow) and O (aquamarine)
- **Win Detection**: Automatically detects winning combinations
- **Game Controls**: Reset current game or start a new game
- **Responsive Design**: Works on different screen sizes
- **Modern UI**: Clean, dark theme with smooth styling

## 🎲 How to Play

1. The game starts with Player X's turn
2. Click on any empty cell to place your mark (X or O)
3. Players alternate turns automatically
4. The first player to get three marks in a row (horizontally, vertically, or diagonally) wins
5. Use the "Reset Game" button to clear the board and start over
6. When someone wins, a victory message appears with a "New Game" button

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional installations required

### Running the Game
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start playing immediately!

## 📁 Project Structure

```
Tic-Tac-Toe Game/
├── index.html      # Main HTML structure
├── style.css       # Styling and layout
├── app.js          # Game logic and functionality
└── README.md       # Project documentation
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic structure and game board layout
- **CSS3**: Modern styling with flexbox, responsive design, and visual effects
- **Vanilla JavaScript**: Game logic, event handling, and DOM manipulation

### Key Features Implementation
- **Win Patterns**: Pre-defined winning combinations checked after each move
- **Game State Management**: Tracks current player turn and game status
- **Button State Control**: Enables/disables buttons based on game state
- **Dynamic Styling**: Color changes based on player moves

### Win Conditions
The game checks for victories in 8 possible patterns:
- 3 horizontal rows
- 3 vertical columns  
- 2 diagonal lines

## 🎨 Styling Features

- **Dark Theme**: Modern dark background with contrasting colors
- **Responsive Grid**: Uses CSS flexbox for perfect alignment
- **Visual Effects**: Box shadows and hover effects
- **Typography**: Clean, readable fonts with appropriate sizing
- **Color Scheme**: 
  - Player X: Yellow
  - Player O: Aquamarine
  - Background: Dark gray
  - Buttons: Dark with shadows

## 🎮 Game Controls

| Button | Function |
|--------|----------|
| Game Cells | Place X or O mark |
| Reset Game | Clear board and restart current game |
| New Game | Start fresh game after someone wins |

## 🔧 Customization

You can easily customize the game by modifying:

- **Colors**: Change player colors in `app.js` and `style.css`
- **Grid Size**: Currently 3x3, but logic can be extended
- **Styling**: Modify button sizes, colors, and effects in `style.css`
- **Animations**: Add CSS transitions for smoother interactions

## 🐛 Known Issues

- None currently reported

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Create a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🎯 Future Enhancements

Potential improvements for future versions:
- [ ] Single player mode with AI opponent
- [ ] Score tracking across multiple games
- [ ] Different difficulty levels
- [ ] Animations for winning combinations
- [ ] Sound effects
- [ ] Mobile touch improvements
- [ ] Online multiplayer capability

## 📞 Contact

If you have any questions or suggestions, feel free to reach out!

---

**Enjoy playing Tic-Tac-Toe! 🎉**
