# Flashcard Quiz App

This is a simple frontend-only flashcard quiz app for studying.

## Features

- Show a question on the front of a card.
- Show the answer with the `Show Answer` button or by clicking the card.
- Move between cards with `Next` and `Previous`.
- Add new flashcards.
- Edit existing flashcards.
- Delete the current flashcard.
- Save cards in the browser using `localStorage`.

## Platform Used

- Frontend: HTML, CSS, JavaScript
- Backend: Not required for this version
- Database: Browser `localStorage`
- Editor: Visual Studio Code or any code editor
- Browser: Chrome, Edge, Firefox, or any modern browser

## How To Run

1. Open this folder:

   `C:\Users\r7\OneDrive\Documents\Flashcard Quiz App`

2. Double-click `index.html`.

3. The app will open in your browser.

You can also use the VS Code Live Server extension:

1. Open the folder in VS Code.
2. Right-click `index.html`.
3. Click `Open with Live Server`.

## File Structure

```text
Flashcard Quiz App/
  index.html   -> Page structure
  style.css    -> App design and responsive layout
  app.js       -> Flashcard logic
  README.md    -> Project explanation
```

## Why No Backend?

This app only needs to store cards for one user on one browser, so a backend is not necessary. JavaScript saves the flashcards in browser storage. If you want login, online sync, or shared decks later, then a backend can be added using Node.js, Express, and a database like MongoDB or MySQL.
