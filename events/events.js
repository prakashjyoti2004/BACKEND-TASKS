const eventEmitter = require('events');

const emitter = new eventEmitter();

emitter.on('orderPlaced', (orderId, user) => 
    { console.log(`Order ${orderId} placed by ${user}`); }); 

emitter.emit('orderPlaced', 101, 'Akki');