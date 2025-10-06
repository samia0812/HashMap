console.log("testHashMap.js started");

const HashMap = require('./hashMap');
console.log("HashMap imported successfully");

const test = new HashMap(0.75);

console.log("Setting values...");

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log("Updating a few values...");
test.set('apple', 'green');
test.set('dog', 'black');

console.log("Adding one more to trigger resize...");
test.set('moon', 'silver');

console.log("Printing results...");
console.log('Keys:', test.keys());
console.log('Values:', test.values());
console.log('Entries:', test.entries());
console.log('Get apple:', test.get('apple'));
console.log('Has lion:', test.has('lion'));
console.log('Remove hat:', test.remove('hat'));
console.log('Length:', test.length());

test.clear();
console.log('After clear:', test.entries());

console.log("Test completed!");