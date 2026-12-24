//to install any package use npm install <package name> in terminal or npm i <package name>
var slugify = require('slugify')

let a = slugify('some string') // some-string
console.log(a);

// if you prefer something other than '-' as separator
const b = slugify('some string', '_')  // some_string
const c = slugify('!@##@! !$%^', '_')  // some_string
console.log(b);
console.log(c);