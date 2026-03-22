const express = require('express');
const path = require('path');
const os = require('os');
const app = express();

const publicPath = path.join(__dirname, '..');
app.use(express.static(publicPath));
app.get('/', (req, res) => {
  const clientIp = req.ip;  
  res.sendFile(path.join(__dirname,'..', '/home.html'));

});
/*
function getLocalIp() {
 const interfaces = os.networkInterfaces();
 
 for (const name of Object.keys(interfaces)){
    for(const iface of interfaces[name]){
      if (iface.family == 'IPv4' && !iface.internal){
        return iface.address;
      }
    }
  }
 return 'localhost';
}*/

function getLocalIp() {
    const interfaces = os.networkInterfaces();
    const results = {}; // Multiple IPs might exist
    
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            // Skip internal and non-IPv4 addresses
            if (iface.family === 'IPv4' && !iface.internal) {
                console.log(`Found interface ${name}: ${iface.address}`);
                // Usually WiFi is "wlan0" (Linux), "en0" (macOS), or contains "Wi-Fi" (Windows)
                if (name.includes('Wi-Fi') || name.includes('WiFi') || name.includes('Wireless') || 
                    name.includes('wlan') || name.includes('en0')) {
                    return iface.address;
                }
                results[name] = iface.address;
            }
        }
    }
    
    // Return the first non-internal IPv4 address found
    const firstIp = Object.values(results)[0];
    console.log('Available IPs:', results);
    return firstIp || 'localhost';
}


const PORT = 3000;
const localIP = getLocalIp();


app.listen(PORT, '0.0.0.0', () => {
  console.log('server running at:');
  console.log('- Local: http://localhost:' + PORT);
  console.log('- Network: http://' + localIP + ':' + PORT);
});