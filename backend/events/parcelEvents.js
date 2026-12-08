const EventEmitter = require('events');

class ParcelEventEmitter extends EventEmitter {}

// Export a single shared EventEmitter instance across the application
module.exports = new ParcelEventEmitter();
