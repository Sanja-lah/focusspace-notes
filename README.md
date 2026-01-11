# FocusSpace Notes

## Preview

![FocusSpace Notes preview](./screenshots/app.png)

A simple notes app for capturing ideas and keeping things clear.

## Features
- Add notes (title + text)
- Edit notes (Save / Cancel)
- Delete notes (with confirmation)
- Search notes by title or text
- Notes persist in localStorage (saved after refresh)

## Tech Stack
- React (Vite)
- JavaScript
- CSS
- localStorage

## Getting Started
1. Install dependencies:
   npm install

2. Run the app:
   npm run dev

## Project Structure
- src/App.jsx — main logic and state
- src/components/Header.jsx — app header
- src/components/NoteForm.jsx — add note form + validation
- src/components/NoteItem.jsx — single note (view/edit)
- src/index.css — styling