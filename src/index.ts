import  { WebSocketServer } from 'ws';
import {createClient } from 'redis'
const sub = createClient();
// sub.on("error", (err) => console.error("Redis error", err));
await sub.connect();
 
let  priceBTC :number
let buyPriceBTC : number
const wss = new WebSocketServer({port : 8080});

wss.on('connection', (ws)=> {
    console.log("connected to ws ")
    ws.on('error', console.error);
    // ws.send("hi")
});

function broadCast(data : any){ 
    wss.clients.forEach((client)=> { 
        if(client.readyState == 1){ 
            client.send(JSON.stringify(data))
        }
    })
}

await sub.subscribe('trades' , (message) => { priceBTC = JSON.parse(message).price;
    buyPriceBTC = JSON.parse(message).buy;
    // console.log("got price from redis stream" + priceBTC) ;
    broadCast({ priceBTC : priceBTC ,buyPriceBTC :  buyPriceBTC})    
    // console.log(JSON.stringify({ priceBTC : priceBTC ,buyPriceBTC :  buyPriceBTC}))
})




// ws.on('message', function message(data) {
//   console.log('received: %s', data);
// });