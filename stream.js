const fs = require('fs');

const readStream = fs.createReadStream('./app.txt',{
    encoding:'utf-8',
    highWaterMark:100
});

readStream.on('data', (chunk) => {
  console.log('\n------------------------');
  console.log(chunk);
});

readStream.on('end', () => {
  console.log('Finished reading file');
});

readStream.on('error', (err) => {
  console.log('Error:', err);
});