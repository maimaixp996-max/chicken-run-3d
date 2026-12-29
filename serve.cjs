const http = require('node:http');
const { readFileSync } = require('node:fs');
const { join, extname } = require('node:path');
const { networkInterfaces } = require('node:os');
const handleScores = require('./scores.cjs')(process.env.FARM_SCORE_FILE || join(__dirname,'local-scores.json'));
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript; charset=utf-8', '.woff2':'font/woff2', '.txt':'text/plain; charset=utf-8' };
const files = new Map(['index.html','three.min.js','THREE-LICENSE.txt','city.js','farm.js','props.js','cast.js','stage-outfits.js','farm-outfits.js','wardrobe.js','calls.js','sound.js','run.js','scene.js','game.js','style.css','farm-font.woff2','OFL.txt'].map(name=>['/'+name,name]));
for(const asset of ['park.js','plaza.js','kitchen.js','lobby.js','lobby.css'])files.set('/'+asset,asset);
files.set('/', 'index.html');
const server = http.createServer((req,res)=>{
  const path=req.url.split('?')[0];
  if(path==='/api/scores')return handleScores(req,res);
  const name=files.get(path);
  if (!name) return res.writeHead(404).end();
  res.setHeader('Content-Type',types[extname(name)]);
  res.end(readFileSync(join(__dirname,name)));
});
server.on('error',err=>{
  if(err.code==='EADDRINUSE'&&port<8010)server.listen(++port,'0.0.0.0');
  else throw err;
});
let port=Number(process.env.FARM_PORT)||8000;
server.on('listening',()=>{
  console.log(`电脑打开 http://localhost:${port}/`);
  console.log('手机连同一个 Wi-Fi，在浏览器打开：');
  for (const items of Object.values(networkInterfaces())) for (const net of items) {
    if(net.family==='IPv4'&&!net.internal)console.log(`http://${net.address}:${port}/`);
  }
  console.log('手机玩时请保持这个窗口打开。按 Ctrl+C 关闭服务。');
});
server.listen(port,'0.0.0.0');
