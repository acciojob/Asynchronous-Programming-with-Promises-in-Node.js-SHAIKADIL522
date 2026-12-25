const https = require('https');

const searchTerm = process.argv[2];
const BASE_URL = 'https://example.com/search?q='; // replace from README

function fetchData(searchTerm) {
  return new Promise((resolve, reject) => {
    if (!searchTerm) return reject(new Error('Search term is required'));

    https.get(BASE_URL + encodeURIComponent(searchTerm), (res) => {
      if (res.statusCode !== 200) {
        res.resume(); // discard the body
        return reject(new Error(`Request failed: ${res.statusCode}`));
      }

      let body = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => (body += chunk));
      res.on('error', reject);
      res.on('end', () => {
        try {
          const data = JSON.parse(body);
          if (Array.isArray(data) && data.length === 0) {
            return reject(new Error('No results found'));
          }
          resolve(data);
        } catch (err) {
          reject(err);
        }
      });
    }).on('error', reject);
  });
}

fetchData(searchTerm)
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error(error.message);
  });