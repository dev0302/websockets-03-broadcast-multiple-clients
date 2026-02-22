// This project is to demonstrate the use of websocket, just how mesages are send accross different sockets, testing can be perform by using two connections, one by postman and another by https://hoppscotch.io/realtime/websocket by sending messages and receiving on both ends simentaneously.

// Are we creating express application ? No.
// We are creating a web socket server.

// 1. first import WebSocket
import { WebSocket, WebSocketServer } from "ws";

// 2. create a connection (these 2 lines are enough to create websocket)
const wss = new WebSocketServer( {port: 8080} );

let userCount = 0;
let allSockets: WebSocket[] = [];
// 3. now this step is something like we do app.post("/signup", (req,res) => {}) .... in express. But here in webSockets since theres no such thing "methods" so here we do just single this this "ws.on"
// now here it says wherenever someone is connecting to my socket then this function "(socket)=>{}" will get called with a refrence to a socket, which lets you talk to that person which is connected to it
// through this socket we can receive or send messages
wss.on("connection", (socket) => {

    allSockets.push(socket);

    userCount += 1;
    console.log("User Connected #" + userCount);

    // 4. Now this is to handle when there come message to this socket from cleint.
    socket.on("message",(message) => {
        console.log("Message Received " + message.toString() );

        // 5. socket.send
        for(let i=0; i<allSockets.length; i++){
            const s = allSockets[i];
            s?.send(message.toString() + ": sent from the server");
        };
        
    });
    
});