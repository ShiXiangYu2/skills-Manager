const fs = require('fs');
const data = JSON.parse(fs.readFileSync('weread_initial_state.json', 'utf-8'));

function show(obj, depth, maxDepth) {
  if (depth > maxDepth) return '...';
  if (typeof obj !== 'object' || obj === null) return JSON.stringify(obj);
  if (Array.isArray(obj)) {
    if (obj.length === 0) return '[]';
    if (obj.length > 5) return '[' + show(obj[0], depth+1, maxDepth) + ', ... ' + (obj.length-1) + ' more]';
    return '[' + obj.map(function(item) { return show(item, depth+1, maxDepth); }).join(', ') + ']';
  }
  var keys = Object.keys(obj);
  if (keys.length === 0) return '{}';
  if (keys.length > 10) {
    var result = '{';
    keys.slice(0, 8).forEach(function(k) { result += '\n  ' + k + ': ' + show(obj[k], depth+1, maxDepth); });
    result += '\n  ... ' + (keys.length-8) + ' more keys}';
    return result;
  }
  var result = '{';
  keys.forEach(function(k) { result += '\n  ' + k + ': ' + show(obj[k], depth+1, maxDepth); });
  return result + '\n}';
}

console.log(show(data, 0, 3));
console.log('\n--- Checking for chapter/content data ---');
// Look for chapter-related keys
function findKeys(obj, target, depth) {
  if (depth > 5) return;
  if (typeof obj !== 'object' || obj === null) return;
  if (Array.isArray(obj)) {
    obj.forEach(function(item) { findKeys(item, target, depth+1); });
  } else {
    Object.keys(obj).forEach(function(k) {
      if (k.toLowerCase().includes(target.toLowerCase())) {
        console.log('Found key:', k, 'type:', typeof obj[k]);
        if (typeof obj[k] === 'string' && obj[k].length < 200) console.log('  value:', obj[k]);
        else if (typeof obj[k] === 'number') console.log('  value:', obj[k]);
        else if (Array.isArray(obj[k])) console.log('  array length:', obj[k].length);
      }
      findKeys(obj[k], target, depth+1);
    });
  }
}
findKeys(data, 'chapter', 0);
findKeys(data, 'chapterInfo', 0);
findKeys(data, 'chapter', 0);
