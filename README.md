# WebSockets – Multiple Clients & Socket Array 🌐

## 📌 Overview
This project demonstrates how **WebSockets handle multiple simultaneous connections** and how messages can be **broadcast across all connected clients** using a shared socket array.

Unlike previous examples with a single client, this implementation stores **all active WebSocket connections** and sends incoming messages to **every connected socket**, simulating real-time multi-user systems such as chat applications.

---

## ✨ Features
- Pure WebSocket server using `ws`
- Supports **multiple client connections**
- Maintains a list of active sockets
- Broadcasts messages to all connected clients
- Tracks number of connected users
- Real-time message delivery across clients

---

## 🛠️ Tech Stack
- **Node.js**
- **WebSocket (`ws`)**
- **TypeScript**
- **Postman / Hoppscotch (for testing)**

---

## 🧠 What I Learned
- How WebSockets handle **multiple concurrent connections**
- Managing and storing active sockets in memory
- Broadcasting messages across all clients
- Difference between:
  - Sending a message to **one socket**
  - Sending a message to **all sockets**
- Real-world foundation for chat systems and live updates

---

## ⚙️ How It Works

### Server Logic
1. A WebSocket server starts on **port 8080**
2. Every new client connection:
   - Is stored in an `allSockets` array
   - Increments the user count
3. When any client sends a message:
   - The server loops through all sockets
   - Sends the message to **every connected client**
4. All connected clients receive messages simultaneously

---

## 🧪 How to Test (Multiple Clients)

You can test this project using **two or more WebSocket clients**.

### Option 1: Postman
- Open Postman → New → WebSocket
- Connect to:

ws://localhost:8080


### Option 2: Hoppscotch
- Visit: https://hoppscotch.io/realtime/websocket
- Connect using the same URL:

ws://localhost:8080


### Test Flow
1. Connect two clients
2. Send a message from one client
3. Message appears on **both clients instantly**

---

## 🚀 How to Run the Project

```bash
npm install
npm run dev

Server runs on:

ws://localhost:8080
📂 Project Structure
websockets-03-sockets-and-socketArray/
│
├── server/
│   └── index.ts        # WebSocket server with socket array
│
├── package.json
├── tsconfig.json
└── README.md

```
🔍 Key Concepts Covered

Persistent WebSocket connections

Socket lifecycle management

In-memory socket storage

Message broadcasting

Multi-client real-time communication

🚀 Future Improvements

Remove disconnected sockets safely

Add user identification per socket

Implement rooms or channels

Add frontend UI for chat

Add message timestamps

📚 Ideal For

Understanding multi-client WebSocket behavior

Learning real-time message broadcasting

Building foundations for chat apps and live dashboards
