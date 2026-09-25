const http = require('http');
const fs = require('fs');
const path = require('path');

// Run next standalone server with static chunks correctly mapped
const publicDir = path.join(__dirname, '..', 'public');
const staticDir = path.join(__dirname, '..', '.next', 'static');

// Copy static to standalone if not present
const standaloneStatic = path.join(__dirname, '..', '.next', 'standalone', '.next', 'static');
const standalonePublic = path.join(__dirname, '..', '.next', 'standalone', 'public');

function copyFolderSync(from, to) {
  if (!fs.existsSync(from)) return;
  if (!fs.existsSync(to)) fs.mkdirSync(to, { recursive: true });
  fs.readdirSync(from).forEach(element => {
    if (fs.lstatSync(path.join(from, element)).isFile()) {
      fs.copyFileSync(path.join(from, element), path.join(to, element));
    } else {
      copyFolderSync(path.join(from, element), path.join(to, element));
    }
  });
}

try {
  copyFolderSync(staticDir, standaloneStatic);
  copyFolderSync(publicDir, standalonePublic);
  console.log('Successfully linked static chunks to standalone server.');
} catch (e) {
  console.error('Copy error:', e);
}

process.env.PORT = 3001;
process.env.HOSTNAME = '0.0.0.0';
require(path.join(__dirname, '..', '.next', 'standalone', 'server.js'));
