# Chat App

A simple chat message app built with **Node.js**, **Express**, **EJS**, and **MongoDB**. It lets you create, view, edit, and delete chat records.

## Features

- View all saved chats
- Create a chat with sender, recipient, and message
- Edit a chat message
- Delete a chat (the app asks for confirmation in the browser)
- Store creation and update timestamps with Mongoose

## Requirements

- Node.js and npm
- MongoDB running locally on the default port (`27017`)

The app connects to the local MongoDB database named `whatsup` at `mongodb://localhost:27017/whatsup`.

## Run locally

1. Open a terminal in the `mongoExp` directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Make sure your local MongoDB server is running.
4. Start the app:

   ```bash
   node index.js
   ```

5. Open [http://localhost:8000/chats](http://localhost:8000/chats) in your browser.

## Main routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/chats` | List chats |
| GET | `/chats/new` | Show the new chat form |
| POST | `/chats` | Save a chat |
| GET | `/chats/:id/edit` | Show the edit form |
| PUT | `/chats/:id` | Update a chat message |
| DELETE | `/chats/:id` | Delete a chat |

The browser forms use `method-override` to send the update and delete requests.

## Project layout

```text
mongoExp/
├── MODELS/chat.js     # Mongoose chat schema and model
├── public/            # CSS and browser JavaScript
├── views/             # EJS pages
├── index.js           # Express app and routes
└── init.js            # Database initialization script
```

Chat records contain `from`, `to`, and `msg` fields. Mongoose timestamps provide `createdAt` and `updatedAt` values.
