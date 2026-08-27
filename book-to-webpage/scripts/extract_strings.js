const fs = require('fs');
const data = JSON.parse(fs.readFileSync('weread_initial_state.json', 'utf-8'));

// Extract all string values from the state that might be useful
function extractStrings(obj, depth) {
  if (depth > 6) return [];
  if (typeof obj === 'string') return [obj];
  if (typeof obj !== 'object' || obj === null) return [];
  if (Array.isArray(obj)) {
    var results = [];
    obj.forEach(function(item) { results = results.concat(extractStrings(item, depth+1)); });
    return results;
  }
  var results = [];
  Object.keys(obj).forEach(function(k) { results = results.concat(extractStrings(obj[k], depth+1)); });
  return results;
}

var strings = extractStrings(data, 0);
var longStrings = strings.filter(function(s) { return s.length > 50 && s.length < 5000; });
console.log('Long strings count:', longStrings.length);
longStrings.forEach(function(s, i) {
  console.log('\n--- String ' + (i+1) + ' (length: ' + s.length + ') ---');
  console.log(s.substring(0, 500));
});
