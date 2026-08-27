const fs = require('fs');
const data = JSON.parse(fs.readFileSync('weread_initial_state.json', 'utf-8'));

// Extract chapter info
function extractChapterInfos(obj) {
  var results = [];
  function traverse(o) {
    if (typeof o !== 'object' || o === null) return;
    if (Array.isArray(o)) {
      o.forEach(function(item) {
        if (item && typeof item === 'object' && item.chapterUid && item.chapterIdx && item.title) {
          results.push({
            uid: item.chapterUid,
            idx: item.chapterIdx,
            title: item.title,
            level: item.level || 1
          });
        }
        traverse(item);
      });
    } else {
      Object.keys(o).forEach(function(k) { traverse(o[k]); });
    }
  }
  traverse(obj);
  results.sort(function(a, b) { return a.idx - b.idx; });
  return results;
}

var chapters = extractChapterInfos(data);
console.log('Total chapters found:', chapters.length);
console.log('\nChapter list:');
chapters.forEach(function(ch) {
  console.log('  ' + ch.idx + '. [' + ch.uid + '] ' + ch.title);
});

// Also extract book info
function findBookInfo(obj) {
  var results = [];
  function traverse(o) {
    if (typeof o !== 'object' || o === null) return;
    if (Array.isArray(o)) {
      o.forEach(function(item) { traverse(item); });
    } else {
      if (o.title && o.author && typeof o.title === 'string') {
        results.push({title: o.title, author: o.author});
      }
      Object.keys(o).forEach(function(k) { traverse(o[k]); });
    }
  }
  traverse(obj);
  return results;
}

var bookInfos = findBookInfo(data);
if (bookInfos.length > 0) {
  console.log('\nBook info:', JSON.stringify(bookInfos[0], null, 2));
}

// Check for book metadata
if (data.bookInfo) {
  console.log('\nBook info:', JSON.stringify(data.bookInfo, null, 2));
}
